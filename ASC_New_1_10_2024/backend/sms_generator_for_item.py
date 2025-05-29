import csv
import openai
import os 
 
def generate_sms_file(ttl_path, model_csv_path, data_csv_path): 
    class_properties = {}
    with open(model_csv_path, 'r') as file:
        reader = csv.reader(file)
        next(reader)  # Skip the header row
        for row in reader:
            class_name = row[0].strip()  # Get the class name from the first column
            properties = {prop.strip(): prop.strip() for prop in row[1:]}  # Use property names as both keys and values
            class_properties[class_name] = properties
    
    
    # Generate ontology using OpenAI's API
    ontology_lines = []
    for class_name, properties in class_properties.items():
        ontology_lines.append(f"Class: {class_name}")
        for prop_name, prop_value in properties.items():
            ontology_lines.append(f"  Property: {prop_name}")
            ontology_lines.append(f"    Value: {prop_value}")
    
    ontology_prompt = '\n'.join(ontology_lines)
    
    
    
    attributes = {}
    with open(data_csv_path, 'r') as file:
            reader = csv.reader(file)
            header = next(reader)  # Get the header row
            for attr in header:
                attributes[attr.strip()] = []  # Initialize an empty list for each attribute
            for row in reader:
                for idx, data in enumerate(row):
                    attributes[header[idx].strip()].append(data.strip())  # Append data to the corresponding attribute
    
    # Generate ontology prompt dynamically
    ontology_lines = []
    for attr, data in attributes.items():
            ontology_lines.append(f"Attribute: {attr}")
            for value in data:
                ontology_lines.append(f"  Data: {value}")
    
    ontology_lines = '\n'.join(ontology_lines)
    
    # Read TTL file
    with open(ttl_path, 'r') as ttl_file:
            ontology_text = ttl_file.read()



    prompt = (
         '''Review this given Product.csv file which has data:
    ProductID,schemaidentifier,ProductNumber,Portfolio,Cost,BaseCode,BaseDescription,LongDescription
    1,S1,P1,Portfolio-A,8000,B01,Laptop,"This is a high-performance laptop designed for gaming enthusiasts"
    2,S2,P2,Portfolio-B,5000,B02,Tablet,"This tablet offers a lightweight design and long battery life for on-the-go productivity" '''
    f"and the ttl ontology for above csv file is listed below:{ontology_text}"
    
    f"Generate a Turtle file ontology which includes comments, domains, labels, and ranges for each class properties based on the given csv file: {ontology_prompt}."
    "Define valid mappings between the classes. For example, establish relationships such as 'hasProperty', 'isA', 'hasPart', etc., linking the classes together."
    "generate ontology ttl file based on above rules"
    f"After creating ontology , create .sms(Stardog Mapping Syntax)using that created ttl ontology and this csv file only: {ontology_lines}"
    f"I have listed some proper rules for generating sms file. follow everything and  generate the sms file only for given csv :{ontology_lines} "
    "importantly consider these rules and implement on generation of sms file:"
    "1.use the PREFIX keyword for namespace declarations instead of prefix."
    """ PREFIX : <http://www.example.com/laptop#>
    2.use the MAPPING keyword to define the mapping, similar to Stardog Designer.
    MAPPING
    3.Specify the CSV file and its properties using the FROM CSV clause. Make sure to include the file path, delimiter, quote character, and whether the file has a header row.
    FROM CSV {
        "file": "data1.csv",
        "delimiter": ",",
        "quote": "\"",
        "header": true
    }
    4.Define the RDF triples to be generated using the TO clause. Use the appropriate namespace prefixes for ontology properties and classes.
    TO {
        ?product a :Product ;
            :ProductID ?product_id ;
            :schemaidentifier ?schema_id ;
            :ProductNumber ?product_number ;
            :Portfolio ?portfolio ;
            :Cost ?cost ;
            :BaseCode ?base_code ;
            :BaseDescription ?base_description ;
            :LongDescription ?long_description .
    }
    5.Specify the conditions for mapping the CSV fields to RDF properties using the WHERE clause. Convert the BIND functions accordingly.
    WHERE {
        BIND(TEMPLATE("http://www.example.com/laptop#Product-{ProductID}") AS ?product)
        BIND(xsd:string(sourceField("ProductID")) AS ?product_id)
        BIND(xsd:string(sourceField("schemaidentifier")) AS ?schema_id)
        BIND(xsd:string(sourceField("ProductNumber")) AS ?product_number)
        BIND(xsd:string(sourceField("Portfolio")) AS ?portfolio)
        BIND(xsd:float(sourceField("Cost")) AS ?cost)
        BIND(xsd:string(sourceField("BaseCode")) AS ?base_code)
        BIND(xsd:string(sourceField("BaseDescription")) AS ?base_description)
        BIND(xsd:string(sourceField("LongDescription")) AS ?long_description)
    }
    and also I am giving some basic definitions :
    WHERE: This part contains the conditions and calculations used to generate RDF triples.
    TEMPLATE: Constructs URIs based on templates with placeholders.
    BIND: Binds values or expressions to variables.
    xsd:float, xsd:date: Functions for type casting to float and date types.
    CONCAT: Concatenates strings.
    BNODE: Generates blank nodes with unique identifiers.
    if needed refer the csv data and create a blank node with a unique identifier generated by concatenating the string for eg:"xyz"(refer csv) with a randomly generated UUID. The STRUUID() function generates a random UUID (Universally Unique Identifier), ensuring that each blank node created will have a unique identifier.,In the WHERE part of the SPARQL query, BNODE is used to generate blank node identifiers for certain properties.
    6. IRI Generation:
    Generate the product IRIs using the BIND function and CONCAT for string concatenation.
    7. Datatype Handling:
    Convert data types using xsd:string, xsd:float, or other appropriate XSD data types.
    """
    
    
        "where attributes are name of the table and data are the data for the table. For eg: if Id is in csv then the data for that will be in ttl. match accordingly and give the sms file"
    
    )

    generated_text = generate_ontology(prompt)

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

    folder_path = "sms_output"

    if not os.path.exists(folder_path):
        os.makedirs(folder_path)

    sms_path = 'generated_file.sms'
 
    # Define the full path where the file will be saved
    file_path = os.path.join(folder_path, sms_path)

    # Save the generated ontology to a file
    with open(file_path, 'w') as file:
        file.write(final_output)
    
    # return generated_text
    return file_path   
 
 
def generate_ontology(template):
    openai.api_key = "574a3f04b89041bf85a3a618b91aa910"
    openai.api_version = "2024-12-01-preview"
    openai.api_type = "azure"
    openai.api_base = "https://genai-test-data-ai-2.openai.azure.com/"
    openapi_deployment_name = "gpt-4.1"
    # question_text="what is the capital of India?"
    messages= [
        {"role": "system", "content":""},
        {"role": "user", "content":template }
    ]
    response = openai.ChatCompletion.create(
        engine=openapi_deployment_name,
        # engine="Deployed-GPT35",
        messages=messages,
        temperature=0
        )
    # print(response['choices'][0]['message']['content'])
    output = response['choices'][0]['message']['content']
    return output
 
 
# generate_sms_file(ttl_path, model_csv_path, data_csv_path)

# generated_text = generate_ontology(prompt)
 
# Save the generated ontology to a file
# ontology_file_path = sms_path
# with open(ontology_file_path, 'w') as file:
#     file.write(generated_text)
