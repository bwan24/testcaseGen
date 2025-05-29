import openai
import pandas as pd
import json
import os
from convertTo_ttl import *



def generate_relationship(json_path1, csv_path):
    

    def chat_with_gpt(prompt):
        openai.api_key = "574a3f04b89041bf85a3a618b91aa910"
        openai.api_version = "2024-12-01-preview"
        openai.api_type = "azure"
        openai.api_base = "https://genai-test-data-ai-2.openai.azure.com/"
        openapi_deployment_name = "gpt-4.1"

        messages = [
            {"role": "system", "content": ""},
            {"role": "user", "content": prompt}
        ]
        response = openai.ChatCompletion.create(
            engine=openapi_deployment_name,
            messages=messages,
            temperature=0,
            seed=42,
            timeout=2000
        )
        return response['choices'][0]['message']['content']

    def generate_ontology_internal(template):
        ontology_text = chat_with_gpt(template)
        return ontology_text



    with open(json_path1, 'r') as file:
        json_data = json.load(file)
        json_data = str(json_data)

    pd.set_option('display.max_columns', None)
    pd.set_option('display.max_rows', None)

    csv_data = pd.read_csv(csv_path)


    ontology_template1 = (
     f"""
        Task:
You are an Supply Chain Management analyst. Your role is to generate relations for newly added classes and attributes with existing classes based on classes and attributes.

 This is the data for existing classes,attributes and relationships:{json_data}
 This is the newly added classes and attributes:{csv_data}, where 1st row is class name . remaining all are its corresponding attributes.

1. Use naming conventions and domain knowledge to infer relationships between classes. 
2. For each pair of classes, explore whether relationships like isA, hasProperty, hasPart, isLocatedIn, participatesIn, or others might be applicable. 
3. If multiple relationship types seem plausible, include them all in the output.
4. Analyse completetly and map relationships between classes by looking their attributes.Generate relations with existing classes, If the newly added classes itself is related .Add relationship between them also.

 generate output in a json format with newly added class, its attribute and relationship with the format in existing one as double quotes.

Instructions:
- Do not include any explanations or apologies in your responses.
- Do not include any explanation or any statements except the generated json data.
- Do not respond to any questions asking for anything other than constructing a SPARQL query.
- Use only the provided classes that have associated attributes and relationship in the provided information.
"""
    
)

    print("prompt2:", ontology_template1)
    generated_text1 = generate_ontology_internal(ontology_template1)
    print(generated_text1)

    json_path2 = 'phase2.json'
    with open(json_path2, 'w') as file2:
        file2.write(generated_text1)

    with open(json_path2, 'r') as ttl_file2:
        json_data2 = ttl_file2.read()
        json_data2 = str(json_data2)

    ontology_template2 = (
    f""" Your task is to generate relavant more mapping relationship between existing classes and newly added classes and also generate mapping relationship between newly added classes if they are related.

    This is the data for existing classes,attributes and relationships:{json_data}
    This is the data for newly added classes,attributes and relationships:{json_data2}
    
1. Use naming conventions and domain knowledge to infer relationships between classes. 
2. For each pair of classes, explore whether relationships like isA, hasProperty, hasPart, isLocatedIn, participatesIn, or others might be applicable. 
3. If multiple relationship types seem plausible, include them all in the output.
4. Analyse completetly and map relationships between classes by looking their attributes.Generate relations with existing classes, If the newly added classes itself is related .Add relationship between them also.

 generate output in a json format with newly added class, its attribute and relationship with the format in existing one as double quotes.

Instructions:
- Do not include any explanations or apologies in your responses.
- Do not include any explanation or any statements except the generated json data.
- Do not respond to any questions asking for anything other than constructing a SPARQL query.
- Use only the provided classes that have associated attributes and relationship in the provided information."""
)

    print("prompt3:", ontology_template2)
    generated_text2 = generate_ontology_internal(ontology_template2)
    print(generated_text2)

    with open(json_path2, 'w') as file2:
        if file2.tell() > 0:
            file2.write('\n')
        file2.write(generated_text2)

    #calling convert to ttl
    ttl_output = json_to_ttl(json_path1,json_path2)
    print(ttl_output)

    folder_path = "ttl_output"

    if not os.path.exists(folder_path):
        os.makedirs(folder_path)


    ontology_file_path2 = 'phase1&2.ttl'

    # Define the full path where the file will be saved
    file_path = os.path.join(folder_path, ontology_file_path2)

    with open(file_path, 'w') as file2:
        file2.write(ttl_output)

    return file_path


