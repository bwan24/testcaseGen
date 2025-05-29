
from langchain.llms import AzureOpenAI
from langchain.chat_models import AzureChatOpenAI
from langchain.embeddings.openai import OpenAIEmbeddings
from langchain.chat_models import ChatOpenAI
chat_llm_deployment = "GPT4_BIG"
from langchain.chat_models import AzureChatOpenAI
# azure_chat_llm = AzureChatOpenAI(
#     openai_api_base="https://genaiserv.openai.azure.com/",
#     openai_api_version = "2023-05-15",
#     deployment_name="GPT4_BIG",
#     openai_api_key= "0f120011140a4215b4d2a18f2dfae544",
#     openai_api_type="azure",
#     max_tokens=700,
#     temperature=0
# )

# azure_chat_llm = ChatOpenAI(
#     model="deepseek-chat",  # DeepSeek 的模型名称
#     base_url="https://api.deepseek.com/v1",  # DeepSeek 的 API 地址
#     api_key="sk-6a334b79d364480b9b08a4d76fc9d9c6",  # 替换为你的 DeepSeek API Key
#     openai_api_type="openai",
#     temperature=0.7,
#     max_tokens=1024,
# )

azure_chat_llm = AzureChatOpenAI(
    openai_api_base="https://genai-test-data-ai-2.openai.azure.com/",
    openai_api_version = "2024-12-01-preview",
    deployment_name="gpt-4.1",
    openai_api_key= "574a3f04b89041bf85a3a618b91aa910",
    openai_api_type="azure",
    max_tokens=700,
    temperature=0
)



