import openai
import pandas as pd
import json
import os

# ttl_path = "eg_ontology.ttl"
# csv_path = "modeldata.csv"
# CACHE_FILE_PATH="response_cache.json"

def generate_ontology(ttl_path, csv_path):
    CACHE_FILE_PATH="response_cache.json"
    def save_cache(cache):
        with open(CACHE_FILE_PATH, "w") as filejson:
            json.dump(cache, filejson)

    def load_cache():
        if os.path.exists(CACHE_FILE_PATH):
            with open(CACHE_FILE_PATH, "r") as filejson:
                return json.load(filejson)
        return {}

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
        response_cache = load_cache()

        if template in response_cache:
            return response_cache[template]

        ontology_text = chat_with_gpt(template)

        response_cache[template] = ontology_text
        save_cache(response_cache)

        return ontology_text

    pd.set_option('display.max_columns', None)
    pd.set_option('display.max_rows', None)

    df = pd.read_csv(csv_path)

    with open(ttl_path, 'r') as ttl_file:
        ontology_ttl = ttl_file.read()

    ontology_template = (
        f"I am providing my csv file : {df}. (Set the display options to show all columns and rows, don't display as '...') the first row is table name and remaining are its attributes."
        " Try to extract the all table names (first row) and put it in one python list and then extract all its attributes in separate data list (for example, 1st column has 1st element table name and remaining are its attributes, ignore the table name. store all attributes as list of lists (i.e) 1st inner list element should contain the 1st table attributes). Don't give any python code. give me the output for my instruction, store table name list as 'classes' and attributes list as 'properties'."
    )

    # print("prompt1:", ontology_template)
    generated_text = generate_ontology_internal(ontology_template)
    # print(generated_text)

    ontology_file_path1 = 'data_from_csv.txt'
    with open(ontology_file_path1, 'w') as file:
        file.write(generated_text)

    with open(ontology_file_path1, 'r') as txt_file:
        ontology_text = txt_file.read()

    ontology_template1 = (
        f"Analyse this ontology file : {ontology_ttl}, and take this as an eg and do generate the similar one with my data."
        " My data are related to laptop manufacturing company. "
        f"Generate a Turtle file ontology which includes comments, domains, labels, and ranges for each class (Table Names List:) and properties (Attributes List:) based on the following available in: {ontology_text}."
        " Don't give any simplified ontology. give full ontology include every class and properties I listed above. "
        " Generate ontology for every classes and every properties (datatypeproperty). Take your own time and continue generating till all classes were covered, ask yourself to continue till generation of all ontology."
        f" Define valid mappings between the classes. For example, establish relationships such as 'hasProperty', 'isA', 'hasPart', etc. by analysing using the class names(table name), link the classes together."
    )

    # print("prompt2:", ontology_template1)
    generated_text1 = generate_ontology_internal(ontology_template1)
    # print(generated_text1)

    ontology_file_path2 = 'ontology_without_mapping.ttl'
    with open(ontology_file_path2, 'w') as file2:
        file2.write(generated_text1)

    with open(ontology_file_path2, 'r') as ttl_file2:
        ontology_ttl2 = ttl_file2.read()

    ontology_template2 = (
        f"Analyse this ontology file and copy this one also in your output: {ontology_ttl2}, and take this as an eg and do continue generation with my remaining classes and properties present in {ontology_text}. "
        "My data are related to laptop manufacturing company. "
        f"Generate a Turtle file ontology which includes comments, domains, labels, and ranges for each class (Table Names List:) and properties (Attributes List:) based on the following remaining available in: {ontology_text}."
        " Don't give any simplified ontology. give full ontology include every class and properties I listed above. "
        " Generate ontology for every classes and every properties (datatypeproperty). Take your own time and continue generating till all classes were covered, ask yourself to continue till generation of all ontology."
        f" Define valid mappings between the classes. For example, establish relationships such as 'hasProperty', 'isA', 'hasPart', etc. by analysing using the class names(table name), link the classes together."
    )

    # print("prompt3:", ontology_template2)
    generated_text2 = generate_ontology_internal(ontology_template2)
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
    
    final_output = extract_blocks(generated_text2)

    # print(final_output)

    folder_path = "ttl_output"
    if not os.path.exists(folder_path):
        os.makedirs(folder_path)

    # Define the full path where the file will be saved
    file_path = os.path.join(folder_path, ontology_file_path2)

    with open(file_path, 'a') as file2:
        if file2.tell() > 0:
            file2.write('\n')
        file2.write(final_output)
    
    # return generated_text2
    return file_path

# generate_ontology(ttl_path, csv_path)
