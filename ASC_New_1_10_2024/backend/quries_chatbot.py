import pandas as pd
from prompts_chatbot import RDF_SPARQL_GENERATION_TEMPLATE, SPARQL_QA_PROMPT, NL_QUERY_PROMPT ,SPARQL_REQA_PROMPT
from prompts_chatbot import RDF_SPARQL_GENERATION_TEMPLATE_PROMPT, RDF_SPARQL_TRANSFOMATION_TEMPLATE_PROMPT
from models import azure_chat_llm
from data_connectors import get_schema
from few_shot import NATURAL_QUERY_EXAMPLE_1,SPARQL_QUERY_EXAMPLE_1,NATURAL_QUERY_EXAMPLE_2,SPARQL_QUERY_EXAMPLE_2,NATURAL_QUERY_EXAMPLE_4,SPARQL_QUERY_EXAMPLE_4
from langchain import LLMChain
# from prompts import *
from data_connectors import get_schema,connect_to_stardog,fetch_details
import re


def generate_transformed_sparql_query(sparQL_query):
    transformation_query_chain = LLMChain(
        llm=azure_chat_llm,
        prompt=RDF_SPARQL_TRANSFOMATION_TEMPLATE_PROMPT,
        memory= None
    )
    result = transformation_query_chain.run(sparQL_QUERY=f"{sparQL_query}",
                                        sparQL_EX_1=f"{NATURAL_QUERY_EXAMPLE_1}",
                                        TRANSFORMED_sparQL_EX_1=f"{SPARQL_QUERY_EXAMPLE_1}")
    return result

def generate_sparql_query(user_query,ontology_data_whole):
    sparQL_query_chain = LLMChain(
        llm=azure_chat_llm,
        prompt=RDF_SPARQL_GENERATION_TEMPLATE_PROMPT,
        memory= None
    )
    result = sparQL_query_chain.run(NL_QUERY=f"{user_query}",
                                        SCHEMA = ontology_data_whole,
                                        NL_EX_1=f"{NATURAL_QUERY_EXAMPLE_1}",
                                        sparQL_EX_1=f"{SPARQL_QUERY_EXAMPLE_1}",
                                        NL_EX_2=f"{NATURAL_QUERY_EXAMPLE_2}",
                                        sparQL_EX_2=f"{SPARQL_QUERY_EXAMPLE_2}",
                                        NL_EX_4=f"{NATURAL_QUERY_EXAMPLE_4}",
                                        sparQL_EX_4=f"{SPARQL_QUERY_EXAMPLE_4}")
    return result

def generate_nl_query(u_query,ontology_data_whole):
    
    nl_query_chain = LLMChain(
        llm=azure_chat_llm,
        prompt=NL_QUERY_PROMPT,
        memory= None
    )
    # print("Printing NL query")
    # print(NL_QUERY_PROMPT)
    result = nl_query_chain.run(query=f"{u_query}",
                                        schema = ontology_data_whole)
    # filled_prompt = NL_QUERY_TEMPLATE.format(query=u_query, schema=ontology_data_whole)
    
    # # Print the filled prompt
    # print("Debug: Filled Prompt ->\n", filled_prompt)
    return result

def generate_sparql(u_query,ontology_data_whole,index=None):
    user_query= generate_nl_query(u_query,ontology_data_whole)
    print(user_query)
    ontology_file_path1 = 'dellchatgpt_result3.txt'
    with open(ontology_file_path1, 'a') as file2:
        if file2.tell() > 0:
            file2.write('\n')
        file2.write(user_query)
    sparQL_query= generate_sparql_query(user_query,ontology_data_whole)
    print(sparQL_query)
    with open(ontology_file_path1, 'a') as file2:
        if file2.tell() > 0:
            file2.write('\n')
        file2.write(sparQL_query)
    # trans_query = generate_transformed_sparql_query(sparQL_query)
    # with open(ontology_file_path1, 'a') as file2:
    #     if file2.tell() > 0:
    #         file2.write('\n') 
    #     file2.write(trans_query)
        
    # print(trans_query)   
    result = sparQL_query
    return result
def modify_sparql_query(query):
        modified_query = re.sub(r'SELECT\s.*?\sWHERE', 'SELECT * WHERE', query, flags=re.DOTALL)
        return modified_query

def generate_response(additional_context,question):
    llm_chain = LLMChain(
        llm=azure_chat_llm,
        prompt=SPARQL_QA_PROMPT
    )
    response = llm_chain.run(context=additional_context,prompt=f"{question}")
    return response     

def Regenerate_response(additional_context,question):
    llm_chain = LLMChain(
        llm=azure_chat_llm,
        prompt=SPARQL_REQA_PROMPT
    )
    response = llm_chain.run(context=additional_context,prompt=f"{question}")
    return response  

def get_answer_chatbot(question):
    from data_connectors import get_schema,connect_to_stardog,fetch_details
    from quries_chatbot import generate_sparql, generate_response
    with open("dellchatgpt_result3.txt", 'a') as file2:
        if file2.tell() > 0:
            file2.write('\n')
        file2.write(question)
    ONTOLOGY_FILE_PATH = "output.ttl"
    with open(ONTOLOGY_FILE_PATH, "r") as file:
        ONTOLOGY_FILE = file.read()
    # with open("check_reading_file.txt", 'w') as file2:
    #     if file2.tell() > 0:
    #         file2.write('\n')
    #     file2.write(ONTOLOGY_FILE)
    sparql_query = generate_sparql(question,ONTOLOGY_FILE)
    modify_query = modify_sparql_query(sparql_query)
    with open("dellchatgpt_result3.txt", 'a') as file2:
        if file2.tell() > 0:
            file2.write('\n')
        file2.write(modify_query)
#     modify_query = """
# PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
# PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
# PREFIX owl: <http://www.w3.org/2002/07/owl#>
# PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
# PREFIX scm: <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/>
# PREFIX so: <https://schema.org/>
# PREFIX skos: <http://www.w3.org/2004/02/skos/core#> 

# SELECT ?route ?origin ?destination ?description ?mileage ?stops
# WHERE {
#   ?route rdf:type scm:ShipingRoute .
#   ?route scm:origin ?origin .
#   ?route scm:destination ?destination .
#   ?route scm:description ?description .
#   ?route scm:mileage ?mileage .
#   ?route scm:numberOfStops ?stops .
#   FILTER(CONTAINS(STR(?origin),"FC002")) 
#   FILTER(CONTAINS(STR(?destination),"DC1"))
# }"""
    res = fetch_details(connect_to_stardog(),modify_query)
    print(res)
    answer = generate_response(res,question)
    answer_final = Regenerate_response(answer,question)
    with open("dellchatgpt_result3.txt", 'a') as file2:
        if file2.tell() > 0:
            file2.write('\n')
        file2.write(answer+"\n")
        file2.write("final answer:")
        file2.write(answer_final)
        file2.write("____________________________________________________________________\n")
    #print(response)
    return answer_final

