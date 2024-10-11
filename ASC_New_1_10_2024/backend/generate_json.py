import json
import rdflib
from generate_relationship_llm import generate_relationship
from rdflib.namespace import RDF, OWL, RDFS

# Function to get the local name from a URI
def get_local_name(uri):
    return uri.split('#')[-1] if '#' in uri else uri.split('/')[-1]

# Load and parse the ontology
def load_ontology(file_path):
    g = rdflib.Graph()
    g.parse(file_path, format='ttl')
    return g

# Extract classes, attributes, and relationships
def extract_ontology_info(graph):
    ontology_info = {}

    # Extract classes
    for cls in graph.subjects(RDF.type, OWL.Class):
        class_name = get_local_name(str(cls))
        ontology_info[class_name] = {
            "attributes": [],
            "relationships": {}
        }

    # Extract ObjectProperties
    for prop in graph.subjects(RDF.type, OWL.ObjectProperty):
        for domain in graph.objects(prop, RDFS.domain):
            range_ = graph.value(prop, RDFS.range)
            if domain and range_:
                class_name = get_local_name(str(domain))
                target_class = get_local_name(str(range_))
                if class_name in ontology_info:
                    ontology_info[class_name]["relationships"][get_local_name(str(prop))] = target_class

    # Extract DatatypeProperties
    for prop in graph.subjects(RDF.type, OWL.DatatypeProperty):
        for domain in graph.objects(prop, RDFS.domain):
            if domain:
                class_name = get_local_name(str(domain))
                if class_name in ontology_info:
                    ontology_info[class_name]["attributes"].append(get_local_name(str(prop)))

    return ontology_info

# Format the ontology information as JSON
def format_ontology_to_json(ontology_info):
    formatted_json = []

    for cls, details in ontology_info.items():
        class_info = {
            "class": cls,
            "attributes": details["attributes"],
            "relationships": details["relationships"]
        }
        formatted_json.append(class_info)
    
    return json.dumps(formatted_json, indent=4)

# Main function
def generate_json_data(ontology_file_path,csv_path):
    graph = load_ontology(ontology_file_path)
    ontology_info = extract_ontology_info(graph)
    formatted_json = format_ontology_to_json(ontology_info)

    # Save the formatted JSON to a file
    json_path = 'phase1only.json'
    with open(json_path, 'w') as json_file:
        json_file.write(formatted_json)
    print("Ontology information has been extracted and saved to .json")

    filepath = generate_relationship(json_path, csv_path)

    return filepath





