import sys
import json
import numpy as np
from abc import ABC, abstractmethod
from sklearn.neighbors import kneighbors_graph, NearestNeighbors
from model import QwenModel, EmbeddingModel, BGELargeZH, BGERerenkerLarge, EmbeddingOperation


class Level():
    def __init__(self) -> None:
        self.current_level = 0
        
    def get_level(self):
        return self.current_level

    def next_level(self):
        self.current_level += 1
        return self.current_level


class Node():
    def __init__(self, id: int, value: str, embedding: list, level: int) -> None:
        self.previous=  []
        self.next = []
        
        self.id = id
        self.value = value
        self.embedding = embedding
        self.level = level
        self.degree = 1

    def update_value(self, value: str):
        self.value = value
        
    def append_next(self, node):
        self.next.append(node)
    
    def append_previous(self, node):
        self.previous.append(node)
        
    def set_previous(self, nodes: list):
        self.previous = nodes
    
    def set_next(self, nodes: list):
        self.next = nodes


class NodeList():
    def __init__(self) -> None:
        self.nodes = []
        self.node_set = set()
    
    def add(self, node_id: int):
        if node_id in self.node_set:
            return False
        self.nodes.append(node_id)
        self.node_set.add(node_id)
        
    def get(self, node_idx: int):
        return self.nodes[node_idx]
    
    def remove(self, node_idx: int):
        node = self.nodes.pop(node_idx)
        self.node_set.pop(node)
        
    def to_list(self):
        return self.nodes
        
    def include(self, node_id: int):
        if node_id in self.node_set:
            return True
        return False
    
    def __len__(self):
        return len(self.nodes)


class TreeNodeList():
    def __init__(self) -> None:
        self.nodes = []
        self.node_set = set()
        
    def add(self, node_id1: int, node_id2: int):
        if (node_id1, node_id2) in self.nodes and (node_id2, node_id1) in self.nodes:
            return False
        self.nodes.append((node_id1, node_id2))
        self.nodes.append((node_id2, node_id1))
        return True
        
    def include(self, node_id1: int, node_id2: int):
        if (node_id1, node_id2) in self.nodes or (node_id2, node_id1) in self.nodes:
            return True
        return False
    
    def __len__(self):
        return len(self.nodes)


class ReverseTree():
    def __init__(self, embeddings: list, values: list) -> None:
        assert len(embeddings) == len(values)
        self._id = 0
        # dict
        self.id_2_node = {}
        # set
        self.tree_nodes = TreeNodeList()
        self.sprase_nodes = NodeList()

        self._init_tree(embeddings, values)
    
    def _init_tree(self, embeddings: list, values: list):
        for embedding, value in zip(embeddings, values):
            node = Node(self._id, value, embedding, level=-1)
            self.id_2_node[self._id] = node
            self.sprase_nodes.add(self._id)
            self._id += 1
        return
    
    def find_minimum(self, distance_graph: list, available_node: list[Node]):
        min_val = float('inf')
        min_index = (-1, -1)
        
        for i in range(len(distance_graph)):
            for j in range(i+1, len(distance_graph[i])):
                if self.tree_nodes.include(available_node[i].id, available_node[j].id):
                    continue
                if distance_graph[i][j] == 0:
                    continue
                if distance_graph[i][j] < min_val:
                    min_val = distance_graph[i][j]
                    min_index = (available_node[i], available_node[j])
                    
        return min_val, min_index
    
    def get_nearest_node(self):
        print(len(self.id_2_node))
        # print(len(self.sprase_nodes))
        available_node = []
        embeddings = []
        for node_id in self.sprase_nodes.to_list():
            node = self.id_2_node[node_id]
            if node.degree > 0:
                available_node.append(node)
                embeddings.append(node.embedding)
        if len(embeddings) >= 15:
            n_neighbours = 15
        else:
            n_neighbours = len(embeddings)
        distance_graph = kneighbors_graph(embeddings, n_neighbours, mode='distance', include_self=True, metric='cosine').toarray()
        # print(distance_graph)
        min_diatance, min_idx = self.find_minimum(distance_graph, available_node)
        if min_idx == (-1, -1):
            return None, None
        return min_diatance, min_idx
    
    def update_sprase_to_tree(self, child_nodes: list, parent_node: Node):
        assert len(child_nodes) == 2
        add_result = self.tree_nodes.add(child_nodes[0].id, child_nodes[1].id)
        if parent_node is not None:
            self.tree_nodes.add(child_nodes[0].id, parent_node.id)
            self.tree_nodes.add(child_nodes[1].id, parent_node.id)
    
    def insert_node(self, value: str, embedding: list, level: int):
        new_node = Node(self._id, value, embedding, level)
        self.sprase_nodes.add(new_node.id)
        self.id_2_node[new_node.id] = new_node
        self._id += 1
        return new_node
        
    def connect_nodes(self, parent: list, child: Node):
        for node in parent:
            node.next.append(child.id)
            child.previous.append(node.id)
            
    def get_leaf_nodes(self):
        leafs = []
        for node in self.id_2_node:
            if len(self.id_2_node[node].next) == 0:
                leafs.append(node)
        return leafs
    
    
class Operation(ABC):
    def __init__(self) -> None:
        pass
    
    @abstractmethod
    def execute(self, node1, node2):
        pass
    
    def set_prompt(self, prompt):
        self.prompt = prompt
    

class MergeOperation(Operation):
    def __init__(self) -> None:
        super().__init__()
        self.model = QwenModel()
        self.prompt = '''
已知以下两个测试场景，请合并两个独立测试场景为一个更为综合的测试用例。

步骤：
1. 分析：
- 仔细阅读两个测试场景，理解它们的目的和测试要求。
- 确认测试场景之间的共同点和相似目标。

2. 整合步骤：
- 将两个测试场景进行整合和重写。
- 确保测试步骤的顺序正确，不会导致逻辑冲突。

3. 简化场景：
- 检查是否有相似或冗余的步骤，可以简化或去除。
- 确保场景仍然保持完整性和准确性。
 
4. 审查：
- 完成合并后，仔细审查整个场景，确保没有遗漏或错误。

<test_scenario>{scenario_1}</test_scenario>
<test_scenario>{scenario_2}</test_scenario>

请用标签 <test_scenario>...</test_scenario> 包裹新的测试场景。
'''
    
    def execute(self, node1, node2):
        input_prompt = self.prompt.format(scenario_1=f"<test_scenario>{node1.value}</test_scenario>", scenario_2=f"<test_scenario>{node2.value}</test_scenario>")
        return self.model.generate(input_prompt)['content']

class Controller():
    def __init__(self, scenaios) -> None:
        self.scenaios = scenaios

        self.embed_model = BGELargeZH()
        self.llm_model = QwenModel()
        self._load_embeddings()
        self.operation = MergeOperation()
        self.reverse_tree = ReverseTree(self.embeddings, self.scenaios)

    def _load_embeddings(self):
        self.embeddings = self.embed_model.encode_batch(self.scenaios)
        
    def run(self, threshold: float=0.2):
        construct_path = []
        while True:
            min_distance, min_node = self.reverse_tree.get_nearest_node()
            if min_node is None:
                break
            if min_distance > threshold:
                self.reverse_tree.update_sprase_to_tree(list(min_node), None)
                print('=== THRESHOLD SKIPPED ===')
                continue
            print(min_node[0].id, min_node[1].id, min_distance)
            # print(min_node[0].value)
            # print(min_node[1].value)
            if min_node[0].level != -1 and min_node[1].level != -1:
                if abs(min_node[0].level - min_node[1].level) > 4:
                    self.reverse_tree.update_sprase_to_tree(list(min_node), None)
                    print('=== LEVEL SKIPPED ===')
                    continue
                if min_node[0].degree > 0 and min_node[1].degree > 0:
                    min_node[0].level = max(min_node[0].level, min_node[1].level)
                    min_node[1].level = max(min_node[0].level, min_node[1].level)
                    min_node[0].degree -= 1
                    min_node[1].degree -= 1
                else:
                    print('=== DEGREE SKIPPED ===')
                    self.reverse_tree.update_sprase_to_tree(list(min_node), None)
                    continue
            elif min_node[0].level == -1 and min_node[1].level == -1:
                min_node[0].level = 1
                min_node[1].level = 1
                min_node[0].degree -= 1
                min_node[1].degree -= 1
            else:
                if min_node[0].degree > 0 and min_node[1].degree > 0:
                    min_node[0].level = max(min_node[0].level, min_node[1].level)
                    min_node[1].level = max(min_node[0].level, min_node[1].level)
                    min_node[0].degree -= 1
                    min_node[1].degree -= 1
                else:
                    print('=== DEGREE SKIPPED ===')
                    self.reverse_tree.update_sprase_to_tree(list(min_node), None)
                    continue
            level = max(min_node[0].level, min_node[1].level) + 1
            mreged_value = self.operation.execute(min_node[0], min_node[1])
            print('=== MERGED ===')
            # print(mreged_value)
            new_node = self.reverse_tree.insert_node(mreged_value, self.embed_model.encode(mreged_value), level)
            construct_path.append([min_node[0].id, min_node[1].id, new_node.id])
            self.reverse_tree.update_sprase_to_tree(list(min_node), new_node)
            self.reverse_tree.connect_nodes(list(min_node), new_node)

        leaf_node = self.reverse_tree.get_leaf_nodes()
        with open(f"test_case_generation/results/goals_reversed_1_15_{threshold}.json", "w") as f:
            scenario = []
            for node in leaf_node:
                scenario.append(self.reverse_tree.id_2_node[node].value)
            json.dump({'scenario_reversed': scenario}, f, indent=4, ensure_ascii=False)
        
        with open("test_case_generation/results/tree_node.json", "w") as f:
            node_dict = {}
            for node in self.reverse_tree.id_2_node:
                node_dict[node] = self.reverse_tree.id_2_node[node].value
            json.dump(node_dict, f, indent=4, ensure_ascii=False)
        
        with open("test_case_generation/results/construct_path.txt", "w") as f:
            for path in construct_path:
                f.write(str(path))
                f.write("\n")


if __name__ == "__main__":
    # print(sys.path)
    scenario_json = json.load(open("test_case_generation/results/scenarios.json"))
    test_scenarios = []
    test_goals = []
    for depen in scenario_json.values():
        for goal in depen:
            scenario_list = goal['test_scenario']
            test_goals.append(goal['test_goal'])
            test_scenarios.extend(scenario_list)
    controller = Controller(test_goals)
    controller.run()
