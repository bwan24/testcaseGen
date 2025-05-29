import json
import re
import openai
import rdflib
from collections import defaultdict


# Define a set of stopwords to be excluded from the query
# stopwords = {'what', 'are', 'the', 'of', 'which', 'is', 'a', 'in', 'for', 'and', 'to', 'up', 'made'}

# OpenAI setup
openai.api_key = "574a3f04b89041bf85a3a618b91aa910"
openai.api_version = "2024-12-01-preview"
openai.api_type = "azure"
openai.api_base = "https://genai-test-data-ai-2.openai.azure.com/"
openapi_deployment_name = "gpt-4.1"

def rephrase(query,log_file):
    with open(log_file, "r") as f:
        context = f.read()
    prompt = f"""
Task: Generate a natural language response from the results of a previous chat history convo.Your task is to rephrase the given question based on the previous chat history.
You are an assistant that creates well-written and human understandable questions . 

For example, if the previous chat history is:
Q: What is the production work schedule for FC001?
A: - The production schedule for plant P3, also known as WorkScheduleP3, is set to start on 22nd April 2024 at 8:00:00.
   - The schedule will end on the same day, 22nd April 2024, at 17:00:00.
   - The shift associated with this schedule is identified as Shift 1.

Next question : "Does this production schedule satisfy upcoming demand orders?"

Rephrased question :"Does the production schedule in FC001 satisfy upcoming demand orders?" 

Explanation for the above example: In previous Q and A. It is clearly about FC001 WorkSchedule. so the next Question(follow up question) "Does the production schedule satisfy upcoming demand orders?", Where it asks for upcoming demand will be relation to FC001 facility (this refers to FC001).So, it includes FC001 and rephrased in this manner.

This is the previous chat history, which includes questions (Q) and answers (A): {context}

This is the next question: {query}

Make your response sound like the information is coming from an AI assistant, but don't add any other information than the one provided.
"""

    rephrase_response = chat_with_gpt(prompt)
    return rephrase_response

def load_ontology_terms(json_file):
    """Load ontology terms from a JSON file."""
    with open(json_file, 'r') as file:
        ontology_terms = json.load(file)
    return ontology_terms

def create_prompt(query, ontology_terms):
  
    """Create a prompt for OpenAI to extract relevant terms from the query."""
    classes = ', '.join([term['class'] for term in ontology_terms])
    attributes = ', '.join([attr for term in ontology_terms for attr in term['attributes']])
    relationships = ', '.join([rel for term in ontology_terms for rel in term['relationships']])
    
    prompt = f"""
        You are a Supply Chain Management Expert. Where given data are related to Laptop Manufacturing Company.
        Task:
        Your task is to generate a list of relevant ontology terms from the given json according to given user query.

        This is the user Query: {query}
        
        Instructions:
        Given the ontology classes: {classes}
        Given the ontology attributes: {attributes}
        Given the ontology relationships: {relationships}

        When generating:
        * Try to avoid unnecessary terms.
        *Dont incluse terms on your own . You should pick relavant terms only as it is in the given json and instructions
        * Ensure that the extracted terms include relevant classes, attributes, and relationships.

        Given json:
        {json.dumps(ontology_terms)}

        Note:
        Do not include any explanations or apologies in your responses.
        Answer should have only extracted terms
        Following is the example for your reference.
        Example1:
        
        Sample Question: List the units manufactured in all plants along with shifts , max and min number of workers?
        [ 'unitsProduced', 'FactoryCapacity', 'belongsToFacility', 'NumberOfWorkers', 'MaxNumberOfWorkers', 'MinNumberOfWorkers', 'PlantId','ProcessingTimeAndResources',]
        (see, for above eg the explanation is: the attribute is unitsProduced is from the class FactoryCapacity and  other related attributes are NumberOfWorkers, MaxNumberOfWorkers, PlantId,  in the class ProcessingTimeAndResources and the relationships for the associate classes are belongsToFacility, hasEquipment,hasItem,hasProduct .) for ProcessingTimeAndResources class there is no relation.If you feel other than mentioned attributes/classes/relationships are matched then u can also consider them according to given ques only(NOte: this is an example only)

         If the  {query} matches with more attributes from differernt clsses then list all attributes along with its associated classes and relationships without fail.Extract only the related attributes to {query}. dont include irrelavant ones or dont copy from given Sample Question example. If extracted terms are like ['totalPartQuantityRequiredForWorkOrder', 'WorkOrderLineItem', 'belongsToWorkOrder', 'hasBOM', 'hasItem', 'hasProduct', 'totalPartShortageQuantityForWorkOrder', 'WorkOrderLineItem', 'belongsToWorkOrder', 'hasBOM', 'hasItem', 'hasProduct', 'unitsProduced', 'FactoryCapacity', 'belongsToFacility', 'hasEquipment', 'hasItem', 'hasProduct'] means exclude the repeated once and give only distinct ['totalPartQuantityRequiredForWorkOrder', 'WorkOrderLineItem', 'belongsToWorkOrder', 'hasBOM', 'hasItem', 'hasProduct', 'WorkOrderLineItem'](note:This is only for example purpose)

        
        """
    return prompt

def chat_with_gpt(prompt, context=""):
    messages = [
        {"role": "system", "content": context},
        {"role": "user", "content": prompt}
    ]
    try:
        response = openai.ChatCompletion.create(
            engine=openapi_deployment_name,
            messages=messages,
            temperature=0,
            seed=42,
            top_p = 0
        )
        return response['choices'][0]['message']['content']
    except openai.error.OpenAIError as e:
        print(f"API Error: {e}")
        return "Sorry, I'm experiencing technical difficulties."

def extract_relevant_terms(query, ontology_terms):
    """Extract relevant ontology terms from the query using OpenAI."""
    prompt = create_prompt(query, ontology_terms)
    response = chat_with_gpt(prompt)
    print(f"LLM Response: {response}")  # Debugging statement
    # Remove unnecessary brackets and quotes
    response = response.replace("[", "").replace("]", "").replace("'", "").strip()
    terms = [term.strip() for term in response.split(',')]
    return terms

def extract_namespaces_and_data(file_path):
    """Extract namespace definitions and the rest of the ontology data from the file."""
    namespaces = []
    ontology_data = []
    with open(file_path, 'r') as file:
        for line in file:
            if line.startswith('@prefix') or line.startswith('PREFIX'):
                namespaces.append(line)
            else:
                ontology_data.append(line)
    return ''.join(namespaces), ''.join(ontology_data)

def load_ontology(file_path):
    """Load the entire ontology from a Turtle (.ttl) file."""
    namespaces, ontology_data = extract_namespaces_and_data(file_path)
    g = rdflib.Graph()
    try:
        g.parse(data=namespaces + ontology_data, format='turtle')
    except rdflib.plugins.parsers.notation3.BadSyntax as e:
        print(f"Syntax error in ontology file: {e}")
        return None
    return g

def index_ontology(graph):
    """Create an index of ontology chunks based on meaningful segments."""
    chunks = defaultdict(list)
    for subj, pred, obj in graph:
        chunks[str(subj)].append((subj, pred, obj))
    return chunks

def extract_relevant_chunks(query_entities, chunks):
    """Extract relevant chunks based on named entities extracted from the query."""
    relevant_chunks = []
    query_entities_lower = [entity.lower() for entity in query_entities]
    for chunk_id, triples in chunks.items():
        for subj, pred, obj in triples:
            if any(entity in str(subj).lower() or entity in str(pred).lower() or entity in str(obj).lower() for entity in query_entities_lower):
                relevant_chunks.append((subj, pred, obj))
    return relevant_chunks

def write_to_file(triples, output_file):
    """Write the extracted triples to a Turtle (.ttl) file."""
    g = rdflib.Graph()
    for subj, pred, obj in triples:
        g.add((rdflib.URIRef(subj), rdflib.URIRef(pred), rdflib.Literal(obj) if isinstance(obj, str) else rdflib.URIRef(obj)))
    g.serialize(destination=output_file, format='turtle')

def extract_ontology_foragents(input_file, query, json_file, output_file):
    """Main function to handle the extraction process."""
    graph = load_ontology(input_file)
    if graph is not None:
        chunks = index_ontology(graph)
        
        ontology_terms = load_ontology_terms(json_file)
        query_entities = extract_relevant_terms(query, ontology_terms)
        print(f"Extracted Terms: {query_entities}")  # Debugging statement
        
        extracted_chunks = extract_relevant_chunks(query_entities, chunks)
        print(f"Extracted Chunks: {len(extracted_chunks)} triples")
        write_to_file(extracted_chunks, output_file)
        print(f"Relevant data written to {output_file}")
    else:
        print("Failed to parse the ontology file.")

def main(input_file, query, json_file, output_file):
    """Main function to handle the extraction process."""
    print(f"Loading ontology from {input_file}")
    graph = load_ontology(input_file)
    if graph is not None:
        chunks = index_ontology(graph)
        
        ontology_terms = load_ontology_terms(json_file)
        query_entities = extract_relevant_terms(query, ontology_terms)
        print(f"Extracted Terms: {query_entities}")  # Debugging statement
        with open("dellchatgpt_result3.txt", 'a') as file2:
            if file2.tell() > 0:
                file2.write('\n')
            file2.write(str(query_entities))
        extracted_chunks = extract_relevant_chunks(query_entities, chunks)
        print(f"Extracted Chunks: {len(extracted_chunks)} triples")
        write_to_file(extracted_chunks, output_file)
        print(f"Relevant data written to {output_file}")
    else:
        print("Failed to parse the ontology file.")


