import json
import requests
from abc import ABC, abstractmethod
from typing import List, Tuple
from FlagEmbedding import FlagModel
from sklearn import cluster
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.neighbors import KNeighborsClassifier



class QwenModel():
    def __init__(self) -> None:
        self.model_url = "http://10.227.226.225:8001/generate"
        
    def send_request(self, 
                     query,
                     system,
                     do_sample=True,
                     top_k=10,
                     max_length=1024,
                     history=None):
        headers = {
            "Content-Type": "application/json",
        }
        data = {
            "query": query,
            "history": history,
            "system": system,
            "params":{
                "top_p": 0.7,
                "max_new_tokens": 1024,
            }
        }
        response = requests.post(self.model_url, json=data)
        # print(response.json())
        return response.json()

    def generate(self, query, system='You are a helpful assistant.', history=[]):
        response = self.send_request(query, system, history)
        return response

        
class EmbeddingModel(ABC):
    def __init__(self) -> None:
        pass
    
    @abstractmethod
    def encode(self, query: str):
        ...
    
    def encode_batch(self, query_list: list):
        return [self.encode(query) for query in query_list]


class BGERerenkerLarge():
    def __init__(self) -> None:
        super(EmbeddingModel).__init__()
        self.model = FlagModel('/home/jintao/models/embedding/bge-reranker-large',
                               query_instruction_for_retrieval="为这个句子生成表示用于聚类：",
                               use_fp16=True)

    def encode(self, query: str):
        return self.model.encode(query, convert_to_numpy=True)
    

class BGELargeZH(EmbeddingModel):
    def __init__(self) -> None:
        super(EmbeddingModel).__init__()
        self.model = FlagModel('/home/jintao/models/embedding/bge-large-zh-v1.5',
                                query_instruction_for_retrieval="为这个句子生成表示用于聚类：",
                                use_fp16=True) # Setting use_fp16 to True speeds up computation with a slight performance degradation

    def encode(self, query: str):
        return self.model.encode(query, convert_to_numpy=True)

    
class EmbeddingOperation():
    def __init__(self) -> None:
        self.cluster_model = KNeighborsClassifier(n_neighbors=3)
    
    def clustering(self, embedding_list: list, n_clusters: int, cluster_mehod: str = None):
        return cluster.k_means(embedding_list, n_clusters=n_clusters)
    
    def get_similarity(self, embedding1: list, embedding2: list):
        return cosine_similarity(embedding1, embedding2)


if __name__ == "__main__":
    # model = QwenModel()
    # resp = model.generate(query="what is the capital of China", system="please answer the question")
    # print(resp.json())
    model = BGELargeZH()
    operation = EmbeddingOperation()
    scenario_1 = '''
"\"场景名称\": \"未输入查询投诉编号\",\n\"场景类别\": \"异常\",\n\"场景描述\": \"用户打开投诉列表页面后直接点击搜索按钮，没有输入投诉编号。\",\n\"前提条件\": \"1. 用户已登录；2. 用户具有查看投诉列表的权限；3. 投诉列表页面已加载完成。\",\n\"输入数据\": \"投诉编号为空\",\n\"操作步骤\": \"1. 打开投诉列表页面；2. 点击搜索按钮。\",\n\"预期输出\": \"系统应显示所有投诉记录，并提示无匹配的投诉记录。\",\n\"后续条件\": \"用户可以继续搜索投诉记录，或者点击重置按钮清除输入，也可以点击新建按钮创建新的投诉记录。\"",
    '''
    scenario_2 = '''
"\"场景名称\": \"空输入查询\",\n\"场景类别\": \"正常\",\n\"场景描述\": \"用户未输入任何投诉编号，直接点击搜索按钮进行查询。\",\n\"前提条件\": \"用户已登录系统，进入投诉管理页面。\",\n\"输入数据\": {\"Complain No.\": \"\"},\n\"操作步骤\": [\n    \"用户在'Complain No.'输入框内未输入任何字符。\",\n    \"用户点击'Search'按钮进行查询操作。\"\n],\n\"预期输出\": {\n    \"系统弹出提示消息，告知用户需输入投诉编号。\",\n    \"页面中的'Complain List'区域保持不变，未显示出新的投诉记录。\n},\n\"后续条件\": \"用户可以在'Complain No.'输入框内输入投诉编号再次尝试查询。\"",
    '''
    print(operation.get_similarity([model.encode(scenario_1)], [model.encode(scenario_2)]))
