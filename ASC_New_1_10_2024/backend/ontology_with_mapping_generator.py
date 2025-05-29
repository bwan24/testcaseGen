import openai
import pandas as pd
import json
import os

ttl_path = "ttl_output/ontology_without_mapping.ttl"
CACHE_FILE_PATH="response_cache.json"
def with_mapping_generate_ontology(ttl_path, CACHE_FILE_PATH):
    # Initialize a response cache dictionary
    response_cache = {}

    # Check if cache file exists
    if os.path.exists(CACHE_FILE_PATH):
        # Load cache data from file
        with open(CACHE_FILE_PATH, "r") as filejson:
            response_cache = json.load(filejson)

    def save_cache():
        # Save response cache to file
        with open(CACHE_FILE_PATH, "w") as filejson:
            json.dump(response_cache, filejson)

    # Read TTL file
    with open(ttl_path, 'r') as ttl_file:
        ontology_ttl = ttl_file.read()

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
            temperature=0
            )
        return response['choices'][0]['message']['content']

    def generate_ontology_internal(template):
        # Check if the prompt is already in the cache
        if template in response_cache:
            return response_cache[template]

        ontology_template = " generate ontology" + template
        output = chat_with_gpt(ontology_template)

        # Store the generated text in the cache
        response_cache[template] = output
         # Save cache to file
        save_cache()
        return output

    ontology_template = (
         f"this is my ttl ontology : {ontology_ttl}" 
         "analyse this completetly and map the relationship(object property) between classes by looking their datatype property for instance: establish relationships such as 'hasProperty', 'isA', 'hasPart', etc. by analysing using the class names(domain) ,eg. the datatype property 'ProductID' is both in class 'product' and in class 'factorycapacity' , so those 2 class can have relationship like 'hasproduct' .Like this analyse all domain names and create object  property for all classes.generate the new ontology with relationships"
        
    )

    # print("prompt1:",ontology_template)
    generated_text = generate_ontology_internal(ontology_template)

    def extract_blocks(data):
        marker = "```"
        blocks = []
        block_found = False
        in_block=False
        current_block = ""
        i=0
        for line in data.splitlines():
            if marker in line:
                i+=1
                if(i==1):
                    in_block = True
                    block_found = True
                    current_block+=line.replace('turtle','').replace(marker,'')+"\n"
                if(i==2):
                    in_block = False
                    blocks.append(current_block)
            elif(i==1):
                current_block+=line.replace('turtle','')+"\n"
        if not block_found:
            blocks=data
        return " ".join(blocks)

    final_output = extract_blocks(generated_text)
    # print(final_output)

    folder_path = "ttl_output"
    if not os.path.exists(folder_path):
        os.makedirs(folder_path)

    # Save the generated data extraction to a file
    ontology_file_path1 = 'ontology_with_mapping.ttl'

    # Define the full path where the file will be saved
    file_path = os.path.join(folder_path, ontology_file_path1)

    with open(file_path, 'w') as file:
        file.write(final_output)

    return file_path

# with_mapping_generate_ontology(ttl_path, CACHE_FILE_PATH)
