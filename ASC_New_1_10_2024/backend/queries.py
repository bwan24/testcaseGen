import pandas as pd
from prompts import RDF_SPARQL_GENERATION_TEMPLATE, SPARQL_QA_PROMPT_IMPACT, SPARQL_QA_PROMPT_RECOMMENDATION, NL_QUERY_PROMPT
from prompts import RDF_SPARQL_GENERATION_TEMPLATE_PROMPT, RDF_SPARQL_TRANSFOMATION_TEMPLATE_PROMPT
from models import azure_chat_llm
from data_connectors import get_schema
from few_shot import NATURAL_QUERY_EXAMPLE_1,SPARQL_QUERY_EXAMPLE_1,NATURAL_QUERY_EXAMPLE_2,SPARQL_QUERY_EXAMPLE_2,NATURAL_QUERY_EXAMPLE_4,SPARQL_QUERY_EXAMPLE_4,NATURAL_LANGUAGE_RESPONSE_4,NATURAL_QUERY_EXAMPLE_5,SPARQL_QUERY_EXAMPLE_5,NATURAL_LANGUAGE_RESPONSE_5, NATURAL_QUERY_EXAMPLE_6,NATURAL_LANGUAGE_RESPONSE_6
from langchain import LLMChain
from prompts import *
import re
from langchain.memory import ConversationBufferMemory 

import json

# Load the relationships from the JSON file
with open('relations.json', 'r') as f:
    relationships = json.load(f)

# Convert relationships to a formatted string
relationships_str = "\n".join([
    f"Class: {rel['class']}\nRelationships: {', '.join([f'{k}: {v}' for k, v in rel['relationships'].items()])}"
    for rel in relationships
])
# memory = ConversationBufferMemory(memory_key="chat_history",return_messages=True)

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
                                        sparQL_EX_4=f"{SPARQL_QUERY_EXAMPLE_4}",
                                        NL_EX_5=f"{NATURAL_QUERY_EXAMPLE_5}",
                                        sparQL_EX_5=f"{SPARQL_QUERY_EXAMPLE_5}")
    
    # memory.save_context(inputs=user_query,outputs=result)
    
    # Store the query and the result in chat history
    # chat_history.add_entry(user_query, result)

    # print("chathistory:",chat_history.get_history())

    return result

def generate_nl_query(u_query,ontology_data_whole):
    
    nl_query_chain = LLMChain(
        llm=azure_chat_llm,
        prompt=NL_QUERY_PROMPT,
        memory= None
    )
    # print("Printing NL query")
    # print(NL_QUERY_PROMPT)
    result = nl_query_chain.run(query=f"{u_query}",schema = ontology_data_whole)
    # filled_prompt = NL_QUERY_TEMPLATE.format(query=u_query, schema=ontology_data_whole)
    
    # # Print the filled prompt
    # print("Debug: Filled Prompt ->\n", filled_prompt)
    # memory.update({"last_nl_query": result})
    return result

def generate_sparql(u_query,ontology_data_whole,index=None):
    user_query= generate_nl_query(u_query,ontology_data_whole)
    print(user_query)
    ontology_file_path1 = 'new_result.txt'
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

def generate_response_impact(additional_context,question,chat_history=[]):
    chat_history_str = '\n'.join(chat_history)
    print("chat_history:",chat_history_str)
    llm_chain = LLMChain(
        llm=azure_chat_llm,
        prompt=SPARQL_QA_PROMPT_IMPACT,
        memory=None
    )
    response = llm_chain.run(context=additional_context,NL_EX_4=f"{NATURAL_QUERY_EXAMPLE_5}",NLR_EX_4=f"{NATURAL_LANGUAGE_RESPONSE_5}",chat_history=chat_history_str,prompt=f"{question}",relationship=f"{relationships_str}")
    # memory.save_context(inputs=question,outputs=response)
    # Update chat history
    chat_history.append(f"Question: {question}")
    chat_history.append(f"Answer: {response}")
    return response,chat_history     


def generate_response_recommendation(additional_context,question,impact_response,chat_history=[]):
    chat_history_str = '\n'.join(chat_history)
    print("chat_history:",chat_history_str)
    llm_chain = LLMChain(
        llm=azure_chat_llm,
        prompt=SPARQL_QA_PROMPT_RECOMMENDATION,
        memory=None
    )
    response = llm_chain.run(context=additional_context,NL_EX_1=f"{NATURAL_QUERY_EXAMPLE_5}",NLR_EX_1=f"{NATURAL_LANGUAGE_RESPONSE_5}",NL_EX_2=f"{NATURAL_QUERY_EXAMPLE_6}",NLR_EX_2=f"{NATURAL_LANGUAGE_RESPONSE_6}",prompt=f"{question}",answer=impact_response)
    # memory.save_context(inputs=question,outputs=response)
    # Update chat history
    chat_history.append(f"Question: {question}")
    chat_history.append(f"Answer: {response}")
    return response,chat_history     

# Define the global variable
global_value = None

def get_answer_impact(question):
    from data_connectors import get_schema,connect_to_stardog,fetch_details
    
    global global_value
    # from quries import generate_sparql, generate_response
    with open("new_result.txt", 'a') as file2:
        if file2.tell() > 0:
            file2.write('\n')
        file2.write(question)
    ONTOLOGY_FILE_PATH = "output.ttl"
    with open(ONTOLOGY_FILE_PATH, "r") as file:
        ONTOLOGY_FILE = file.read()
    sparql_query = generate_sparql(question,ONTOLOGY_FILE)
    sparql_query = """SELECT ?plantId ?equipment ?numberOfWorkers ?minNumberOfWorkers ?maxNumberOfWorkers ?processingTime ?unitsproduced  WHERE {
 ?factoryCapacity rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/FactoryCapacity> .
 ?factoryCapacity <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/hasEquipment> ?eq .
 ?factoryCapacity <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/unitsProduced> ?unitsproduced .
 ?factoryCapacity <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/belongsToFacility> ?facility .
?eq rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/Equipment> .
?eq <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/hasProcessingTimesAndResources> ?processing .
?processing scm:ObjectInstance ?equipment .
 ?processing rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/ProcessingTimesAndResources> .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/NumberOfWorkers> ?numberOfWorkers .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/MinNumberOfWorkers> ?minNumberOfWorkers .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/MaxNumberOfWorkers> ?maxNumberOfWorkers .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/PlantId> ?plantId .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/ProcessingTime> ?processingTime .
  FILTER(CONTAINS(STR(?facility),"FC001"))
}"""
    # modify_query = modify_sparql_query(sparql_query)
    res = fetch_details(connect_to_stardog(),sparql_query)
    print(res)
    answer,chat_history = generate_response_impact(res,question)
    with open("new_result.txt", 'a') as file2:
        if file2.tell() > 0:
            file2.write('\n')
        file2.write(answer)
    global_value = answer
    print("global impact response:",global_value)
    return {
        "input": question,
        "sparql_query": sparql_query,
        "sparql_result": res,
        "output": answer
    }




def get_answer_recommendation(question):

    print("impact responses:",global_value)

    from data_connectors import get_schema,connect_to_stardog,fetch_details
    
    # from quries import generate_sparql, generate_response
    with open("new_result.txt", 'a') as file2:
        if file2.tell() > 0:
            file2.write('\n')
        file2.write(question)
    ONTOLOGY_FILE_PATH = "output.ttl"
    with open(ONTOLOGY_FILE_PATH, "r") as file:
        ONTOLOGY_FILE = file.read()

    # sparql_query = generate_sparql(question,ONTOLOGY_FILE)
    # modify_query = modify_sparql_query(sparql_query)

    modify_query = """SELECT ?plantId ?equipment ?numberOfWorkers ?minNumberOfWorkers ?maxNumberOfWorkers ?processingTime ?unitsproduced  WHERE {
 ?factoryCapacity rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/FactoryCapacity> .
 ?factoryCapacity <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/hasEquipment> ?eq .
 ?factoryCapacity <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/unitsProduced> ?unitsproduced .
 ?factoryCapacity <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/belongsToFacility> ?facility .
?eq rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/Equipment> .
?eq <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/hasProcessingTimesAndResources> ?processing .
?processing scm:ObjectInstance ?equipment .
 ?processing rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/ProcessingTimesAndResources> .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/NumberOfWorkers> ?numberOfWorkers .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/MinNumberOfWorkers> ?minNumberOfWorkers .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/MaxNumberOfWorkers> ?maxNumberOfWorkers .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/PlantId> ?plantId .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/ProcessingTime> ?processingTime .
  FILTER(CONTAINS(STR(?facility),"FC001"))
}"""

    with open("new_result.txt", 'a') as file2:
        if file2.tell() > 0:
            file2.write('\n')
        file2.write(modify_query)

    res = fetch_details(connect_to_stardog(),modify_query)
    
    print(res)
    answer,chat_history = generate_response_recommendation(res,question,global_value)
    with open("new_result.txt", 'a') as file2:
        if file2.tell() > 0:
            file2.write('\n')
        file2.write(answer)
    return {
        "input": question,
        "sparql_query": modify_query,
        "sparql_result": res,
        "output": answer
    }