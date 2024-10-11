from __future__ import annotations
import json
import os

from data_connectors import get_schema, connect_to_stardog, fetch_details
from quries import generate_sparql, generate_response, get_answer
from extract_onto import *


def chatbot():
    
    
    
    print("Hello! I am your chatbot. Ask me anything about your data. Type 'exit' to end the conversation.")
    
    while True:
        query = input("You: ")
        
        if query.lower() == 'exit':
            print("Goodbye!")
            break 
            
        
        input_file = 'Ontology.ttl'
        json_file = 'Ontology.json'
        output_file = 'output.ttl'
    

        main(input_file,query,json_file,output_file)
        response = get_answer(query)
        print(f"Bot: {response}")
        

if __name__ == "__main__":
    chatbot()
    
    
