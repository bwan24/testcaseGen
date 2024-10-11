
from langchain.llms import AzureOpenAI
from langchain.chat_models import AzureChatOpenAI
from langchain.embeddings.openai import OpenAIEmbeddings

chat_llm_deployment = "GPT4_BIG"
from langchain.chat_models import AzureChatOpenAI
azure_chat_llm = AzureChatOpenAI(
    openai_api_base="https://genaiserv.openai.azure.com/",
    openai_api_version = "2023-05-15",
    deployment_name=chat_llm_deployment,
    openai_api_key= "0f120011140a4215b4d2a18f2dfae544",
    openai_api_type="azure",
    max_tokens=700,
    temperature=0
)



