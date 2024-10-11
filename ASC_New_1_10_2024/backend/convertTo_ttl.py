import json


def json_to_ttl(json_path1,json_path2):

    with open(json_path1, 'r') as file:
        data1 = json.load(file)
    with open(json_path2, 'r') as file:
        data2 = json.load(file)

    data = data1+data2

    prefixes = [
    "@prefix : <http://api.stardog.com/> .",
    "@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .",
    "@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .",
    "@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .",
    "@prefix owl: <http://www.w3.org/2002/07/owl#> .",
    "@prefix scm: <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/> .",
    "@prefix stardog: <tag:stardog:api:> ."
]

    ttl = '\n'.join(prefixes) + '\n\n'
    
    for entry in data:
        class_name = entry['class']
        ttl += f"scm:{class_name} a owl:Class ;\n"
        ttl += f'  rdfs:label "{class_name}" ;\n'
        ttl += f'  <tag:stardog:designer:colorId> "sd-qb-teal" .\n\n'

        
        for attribute in entry['attributes']:
            ttl += f"scm:{attribute} a owl:DatatypeProperty ;\n"
            ttl += f'  rdfs:label "{attribute}" ;\n'
            ttl += f"  rdfs:domain scm:{class_name} ;\n"
            ttl += f"  rdfs:range xsd:string .\n\n"
        
        for relationship, related_class in entry['relationships'].items():
            ttl += f"scm:{relationship} a owl:ObjectProperty ;\n"
            ttl += f'  rdfs:label "{relationship}" ;\n'
            ttl += f"  rdfs:domain scm:{class_name} ;\n"
            ttl += f"  rdfs:range scm:{related_class} .\n\n"
    
    return ttl.strip()


