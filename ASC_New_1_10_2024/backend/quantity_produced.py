def quantity_triggerImpactAgent():
    input_query = "At plant FC001, a total of 14 workers are scheduled to work across all equipments. However, the worker turnout for today is 13"
   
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
    
    sparql_result = [{"plantId": {"type": "literal", "value": "FC001"}, "equipment": {"type": "literal", "value": "FC001_Motherboard Inspection_ "}, "numberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "4"}, "minNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "4"}, "maxNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "4"}, "processingTime": {"type": "literal", "value": "Random.Uniform(2.2,2.7)"}, "unitsproduced": {"type": "literal", "value": "220"}}, {"plantId": {"type": "literal", "value": "FC001"}, "equipment": {"type": "literal", "value": "FC001_CNC Machine_ "}, "numberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "1"}, "minNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "1"}, "maxNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "1"}, "processingTime": {"type": "literal", "value": "Random.Uniform(1,3)"}, "unitsproduced": {"type": "literal", "value": "240"}}, {"plantId": {"type": "literal", "value": "FC001"}, "equipment": {"type": "literal", "value": "FC001_Top Half Assembly_ML1001"}, "numberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "4"}, "minNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "4"}, "maxNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "12"}, "processingTime": {"type": "literal", "value": "Random.Uniform(18,22)"}, "unitsproduced": {"type": "literal", "value": "236"}}, {"plantId": {"type": "literal", "value": "FC001"}, "equipment": {"type": "literal", "value": "FC001_Bottom Half Assembly_ML1001"}, "numberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "2"}, "minNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "2"}, "maxNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "8"}, "processingTime": {"type": "literal", "value": "Random.Uniform(28,30)"}, "unitsproduced": {"type": "literal", "value": "219"}}, {"plantId": {"type": "literal", "value": "FC001"}, "equipment": {"type": "literal", "value": "FC001_Etching Machine_ "}, "numberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "1"}, "minNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "1"}, "maxNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "1"}, "processingTime": {"type": "literal", "value": "Random.Uniform(0.02,0.07)"}, "unitsproduced": {"type": "literal", "value": "276"}}, {"plantId": {"type": "literal", "value": "FC001"}, "equipment": {"type": "literal", "value": "FC001_Quality Check_ "}, "numberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "1"}, "minNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "1"}, "maxNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "1"}, "processingTime": {"type": "literal", "value": "Random.Uniform(13,17)"}, "unitsproduced": {"type": "literal", "value": "276"}}, {"plantId": {"type": "literal", "value": "FC001"}, "equipment": {"type": "literal", "value": "FC001_Packing_ "}, "numberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "1"}, "minNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "1"}, "maxNumberOfWorkers": {"datatype": "http://www.w3.org/2001/XMLSchema#integer", "type": "literal", "value": "1"}, "processingTime": {"type": "literal", "value": "Random.Uniform(1,2)"}, "unitsproduced": {"type": "literal", "value": "276"}}]
    
    output = """Based on the data provided, the decrease in the number of workers from 14 to 13 at plant FC001 will have the following impacts:\n\n1. Impact on Processing Time: The processing time will increase due to the decrease in worker count. The equipment with the highest processing time, which is 'FC001_Bottom Half Assembly_ML1001' with a processing time range of 28 to 30 minutes, will be most affected. If we assume that the missing worker was assigned to this equipment, the processing time could potentially increase by approximately 7.14% (1/14*100), assuming equal distribution of work among workers.\n\n2. Impact on Units Produced: Due to the reduction in worker count, the number of finished products can reduce from 191 to as low as 126, if the reduction in worker count is reflected in the equipment "FC001_Bottom Half Assembly_ML001", which as a processing time range of 28 to 30 minutes.\n\n3. Impact on orders: The orders that will be impacted due to the decrease in worker count are those associated with the 'FC001_Bottom Half Assembly_ML1001' equipment. These orders include 'PO1001', 'PO1002', 'PO1003', 'PO1004', 'PO1005', 'PO1006', 'PO1007', and 'PO1008'. The impact on these orders will be in terms of increased processing time and decreased units produced.\n\nPlease note that these impacts are calculated based on the assumption that the decrease in workers will affect the equipment with the highest processing time. The actual impacts may vary based on the distribution of workers across different equipments."""

    return {
        "input": input_query,
        "sparql_query": sparql_query,
        "sparql_result": sparql_result,
        "output": output
    }
    

def quantity_RecommendationAgent():
    input_query = "At plant FC001, a total of 14 workers are scheduled to work across all equipments. However, the worker turnout for today is 13"
   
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
   
    sparql_result =  []
   
    output = """Based on the provided data and impacts, here are some specific recommendations to maintain efficient production at plant FC001:1. Reallocation of Workers: Reallocate one worker from the 'FC001_Motherboard Inspection' equipment to the 'FC001_Bottom Half Assembly_ML1001' equipment. This will help maintain the processing time and units produced for the 'FC001_Bottom Half Assembly_ML1001' equipment.2. Prioritize orders: The 'FC001_Bottom Half Assembly_ML1001' equipment can maintain its production of 219 units, allowing high priority orders 'PO1001', 'PO1004', and 'PO1007' to be fulfilled first. Medium priority orders 'PO1002', 'PO1005', and 'PO1008' can be scheduled next, and low priority orders 'PO1003' and 'PO1006' can be planned for a later date.\n\nPlease note that these recommendations are based on the provided data and impacts, and the actual results may vary based on the distribution of workers across different equipments and other factors not included in the data."""
 
   
   
    return {
        "input": input_query,
        "sparql_query": sparql_query,
        "sparql_result": sparql_result,
        "output": output
    }