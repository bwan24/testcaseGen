from models import azure_chat_llm
from langchain.document_loaders import CSVLoader
from langchain.vectorstores import DocArrayInMemorySearch
from langchain.indexes import VectorstoreIndexCreator
import stardog

# END_POINT = "https://sd-f4971108.stardog.cloud:5820"
# USER_NAME = "mayank23"
# PASSWORD = "Ha9000@acc@acc"
# DB_NAME = "fixed_uri_ttl2"

END_POINT = "https://sd-b035654c.stardog.cloud:5820"
USER_NAME = "moneyice@163.com"
PASSWORD = "qqqq1111qqqq"
DB_NAME = "ASC"

# END_POINT = "http://localhost:5820"
# USER_NAME = "admin"
# PASSWORD = "admin"
# DB_NAME = "fixed_uri_ttl2"


def connect_to_stardog():
    # Connect to Stardog
    conn_details = {
        'endpoint': END_POINT,
        'username': USER_NAME,
        'password': PASSWORD
    }
    conn = stardog.Connection(DB_NAME, **conn_details)
    return conn

def fetch_details(conn, query):
    try :
        results =  conn.select(query)
        # print(results)
        return results["results"]["bindings"]
    except Exception as e:
        return ""
    
# def create_index(file):
#     loader = CSVLoader(file_path=file)
#     index = VectorstoreIndexCreator(
#         vectorstore_cls=DocArrayInMemorySearch,
#         embedding=embeddings
#     ).from_loaders([loader])
#     return index

# def query_index(index,query_str:str):
#     return index.query(query_str, llm=azure_chat_llm)
    
def get_schema(file):
    with open(file, "r") as file:
        ontology_data = file.read()
    print(ontology_data)

    # Counting tokens
    total_tokens = 0
    for line in ontology_data:
        tokens = line.split()
        total_tokens += len(tokens)

    # print("Total number of tokens:", total_tokens)

    lines = ontology_data.split("\n")
    filtered_lines = [line for line in lines if not line.strip().startswith('###')]
    filtered_lines = [line for line in filtered_lines if not line.strip().startswith('#')]
    ontology_data_whole = "\n".join(filtered_lines)

    # Counting tokens
    total_tokens = 0
    for line in ontology_data_whole:
        tokens = line.split()
        total_tokens += len(tokens)

    # print("Total number of tokens:", total_tokens)
    return ontology_data

# def get_schema_properties():
#     conn = connect_to_stardog()

# def get_schema_triples():
#     conn = connect_to_stardog()

# def get_structured_schema():
#     node_properties,relationships_properties = get_schema_properties()
#     relationships = get_schema_triples()
#     schema = f"""
#     Node properties are the following:
#     {[el['output'] for el in node_properties]}
#     Relationship properties are the following:
#     {[el['output'] for el in relationships_properties]}
#     The relationships triples are the following:
#     {[el['output'] for el in relationships]}
#     """
#     return schema