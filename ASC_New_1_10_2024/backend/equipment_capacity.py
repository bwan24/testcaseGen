from flask import jsonify

def equipment_triggerImpactAgent():
    input_query = "top half assembly in Facility FC001 is utilized at 60% capacity whereas its maximum utilization can be at 100% capacity"

    prompt = "what is the impact on not running TopHalfAssembly at its maximum capacity in FC001 on production"
    
    sparql_query = """
    <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
    PREFIX owl: <http://www.w3.org/2002/07/owl#>
    PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
    PREFIX scm: <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/>
    PREFIX so: <https://schema.org/>
    SELECT distinct *
    WHERE {
    ?equipmentCapacityPlanning scm:minUtilization ?minUtilization .
    ?equipmentCapacityPlanning scm:maxUtilization ?maxUtilization .
    ?equipmentCapacityPlanning scm:minUnitsProduced ?minUnitsProduced .
    ?equipmentCapacityPlanning scm:maxUnitsProduced ?MaxUnitsProduced .
    ?equipmentCapacityPlanning so:belongsToFacility ?facility .
    ?equipmentCapacityPlanning scm:hasEquipment ?equipmentid .
    ?equipmentid so:name ?equipmentname .
    ?equipmentid scm:equipmentStatus "Active" .
    FILTER(?minUtilization!=?maxUtilization)
    }
    }
    """
    
    sparql_result = [{'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1001'}, 'minUtilization': {'type': 'literal', 'value': '60%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '200'}, 'minUnitsProduced': {'type': 'literal', 'value': '100'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1002'}, 'minUtilization': {'type': 'literal', 'value': '65%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '300'}, 'minUnitsProduced': {'type': 'literal', 'value': '150'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1003'}, 'minUtilization': {'type': 'literal', 'value': '70%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '240'}, 'minUnitsProduced': {'type': 'literal', 'value': '120'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1004'}, 'minUtilization': {'type': 'literal', 'value': '75%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '260'}, 'minUnitsProduced': {'type': 'literal', 'value': '130'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1005'}, 'minUtilization': {'type': 'literal', 'value': '80%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '280'}, 'minUnitsProduced': {'type': 'literal', 'value': '140'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1006'}, 'minUtilization': {'type': 'literal', 'value': '50%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '220'}, 'minUnitsProduced': {'type': 'literal', 'value': '110'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1007'}, 'minUtilization': {'type': 'literal', 'value': '55%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '230'}, 'minUnitsProduced': {'type': 'literal', 'value': '115'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1008'}, 'minUtilization': {'type': 'literal', 'value': '60%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '250'}, 'minUnitsProduced': {'type': 'literal', 'value': '125'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1009'}, 'minUtilization': {'type': 'literal', 'value': '65%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '270'}, 'minUnitsProduced': {'type': 'literal', 'value': '135'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1010'}, 'minUtilization': {'type': 'literal', 'value': '70%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '290'}, 'minUnitsProduced': {'type': 'literal', 'value': '145'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1011'}, 'minUtilization': {'type': 'literal', 'value': '75%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '310'}, 'minUnitsProduced': {'type': 'literal', 'value': '155'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1012'}, 'minUtilization': {'type': 'literal', 'value': '50%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '320'}, 'minUnitsProduced': {'type': 'literal', 'value': '160'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1013'}, 'minUtilization': {'type': 'literal', 'value': '55%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '330'}, 'minUnitsProduced': {'type': 'literal', 'value': '165'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1014'}, 'minUtilization': {'type': 'literal', 'value': '60%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '340'}, 'minUnitsProduced': {'type': 'literal', 'value': '170'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1015'}, 'minUtilization': {'type': 'literal', 'value': '65%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '350'}, 'minUnitsProduced': {'type': 'literal', 'value': '175'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1016'}, 'minUtilization': {'type': 'literal', 'value': '70%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '360'}, 'minUnitsProduced': {'type': 'literal', 'value': '180'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1017'}, 'minUtilization': {'type': 'literal', 'value': '75%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '370'}, 'minUnitsProduced': {'type': 'literal', 'value': '185'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1018'}, 'minUtilization': {'type': 'literal', 'value': '50%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '380'}, 'minUnitsProduced': {'type': 'literal', 'value': '190'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1019'}, 'minUtilization': {'type': 'literal', 'value': '55%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '390'}, 'minUnitsProduced': {'type': 'literal', 'value': '195'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1020'}, 'minUtilization': {'type': 'literal', 'value': '60%'}, 'maxUnitsProduced': {'type': 'literal', 'value': '400'}, 'minUnitsProduced': {'type': 'literal', 'value': '200'}}]
    
    output = """Lesser utilization of equipment than the minimum utilization allocated to it can result 
    in underproduction. With the current utilization of 60%, the TopHalfAssembly is producing 144 units per day. 
    However, the output of other equipments is around 200 units per day.
    This means that the equipment is not being used to its full potential, 
    which could result in inefficiencies and might not produce the minimum unit of products. 
    This could impact the overall production capacity and potentially lead to delays or shortfalls in meeting production targets."""
    
    return {
        "input": input_query,
        "sparql_query": sparql_query,
        "sparql_result": sparql_result,
        "output": output
    }
    
    # return jsonify(response_data)


def equipment_RecommendationAgent():
    input_query = "what are the recommendations to prevent impact on equipment capacity if equipment utilization is less than expected"
   
    sparql_query = """
    PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
    \nPREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
    \nPREFIX owl: <http://www.w3.org/2002/07/owl#>
    \nPREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
    \nPREFIX schema: <https://schema.org/>
    \nPREFIX ns1: <tag:stardog:designer:>
    \nPREFIX scp: <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/>
    \n\nSELECT *
    \nWHERE {
    \n  ?resource rdf:type scp:EquipmentCapacityPlanning .
    \n  #?resource scp:minUtilization ?minUtilization .
    \n}"""
   
    sparql_result = [{'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1001'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1002'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1003'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1004'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1005'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1006'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1007'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1008'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1009'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1010'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1011'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1012'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1013'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1014'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1015'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1016'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1017'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1018'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1019'}}, {'resource': {'type': 'uri', 'value': 'tag:stardog:designer:final_scm_ttl:data:EquipmentCapacityPlanning:ECP1020'}}]
   
    output = """To avoid bottlenecks in 
    production due to under utilization of TopHalfAssembly, you need to increase the utilization to 
    around 80%. So that it produces around 200 units per day in accordance with rest of the equipments 
    in the plant."""
   
    return {
        "input": input_query,
        "sparql_query": sparql_query,
        "sparql_result": sparql_result,
        "output": output
    }
   
    # return jsonify(response_data)