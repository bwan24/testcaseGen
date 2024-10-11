NATURAL_QUERY_EXAMPLE_1 = """At plant FC001, a total of 14 workers are scheduled to work. However, the number of workers decreased in 'Motherboard Inspection' equipment. What will be the impact in order to maintain efficient production?
"""
SPARQL_QUERY_EXAMPLE_1="""
PREFIX scm: <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/>
 
SELECT * WHERE {
  ?equipment rdf:type scm:Equipment .
  ?equipment scm:name ?equipmentname .
  ?equipment scm:belongsToFacility ?facility .
  ?facility scm:facilityCode ?facilityCode .
  ?processing rdf:type scm:ProcessingTimesAndResources .
  ?processing scm:ProcessingTime ?processingTime .
  ?processing scm:NumberOfWorkers ?numberOfWorkers .
  ?processing scm:MinNumberOfWorkers ?minNumberOfWorkers .
  ?processing scm:PlantId ?plantId .
  ?processing scm:ObjectInstance ?objectInstance .
  ?factoryCapacity rdf:type scm:FactoryCapacity .
  ?factoryCapacity scm:unitsProduced ?unitsProduced .
  ?factoryCapacity scm:belongsToFacility ?facilityCapacity .
  FILTER(CONTAINS(STR(?equipmentname),"Motherboard Inspection")) 
  FILTER(CONTAINS(STR(?facilityCode),"FC001")) 
  FILTER(CONTAINS(STR(?plantId),"FC001")) 
  FILTER(CONTAINS(STR(?objectInstance),"Motherboard Inspection")) 
}"""

NATURAL_QUERY_EXAMPLE_2="""what is the impact on outbound delivery times in shift 1 if the worker turnout is less than the minimum number of workers in plant 'FC001'?"""

SPARQL_QUERY_EXAMPLE_2="""
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>

SELECT * WHERE {
  ?logistics rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/LogisticsCycleTime> .
  ?logistics <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/DeliveryTime> ?deliveryTime .
  ?logistics <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/FacilityCenterID> ?facilityCenterID .
  
  ?processing rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/ProcessingTimesAndResources> .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/NumberOfWorkers> ?numberOfWorkers .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/MinNumberOfWorkers> ?minNumberOfWorkers .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/PlantId> ?plantId .
  
  ?workSchedule rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/WorkSchedule> .
  ?workSchedule <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/ShiftId> ?shiftId .
  
  FILTER(CONTAINS(STR(?facilityCenterID),"FC001")) 
  FILTER(CONTAINS(STR(?plantId),"FC001")) 
  FILTER(CONTAINS(STR(?workSchedule),"FC001")) 
  FILTER(CONTAINS(STR(?shiftId),"1")) 
}
"""

# NATURAL_QUERY_EXAMPLE_4 = """list the units manufactured in all plants along with shifts , max and min number of workers"""
 
# SPARQL_QUERY_EXAMPLE_4 = """
# PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
 
# SELECT  ?numberOfWorkers ?maxNumberOfWorkers ?minNumberOfWorkers ?unitsProduced ?plant
# WHERE {
#   ?instance rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/ProcessingTimesAndResources> .
#   ?instance <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/NumberOfWorkers> ?numberOfWorkers .
#   ?instance <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/MaxNumberOfWorkers> ?maxNumberOfWorkers .
#   ?instance <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/MinNumberOfWorkers> ?minNumberOfWorkers .
#   ?instance <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/PlantId> ?plantId.
 
#   ?factoryCapacity rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/FactoryCapacity> .
#   ?factoryCapacity <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/unitsProduced> ?unitsProduced .
#   ?factoryCapacity <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/belongsToFacility> ?plant.
#   FILTER(CONTAINS(STR(?plant),STR(?plantId)))
 
# }"""


NATURAL_QUERY_EXAMPLE_4 = """how to prevent or reduce the impact on outbound delivery times in shift 1 if the worker turnout is less than the minimum number of workers in plant 'FC001'?"""
 
SPARQL_QUERY_EXAMPLE_4 = """
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>

SELECT * WHERE {
  ?logistics rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/LogisticsCycleTime> .
  ?logistics <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/DeliveryTime> ?deliveryTime .
  ?logistics <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/FacilityCenterID> ?facilityCenterID .
  
  ?processing rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/ProcessingTimesAndResources> .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/NumberOfWorkers> ?numberOfWorkers .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/MinNumberOfWorkers> ?minNumberOfWorkers .
  ?processing <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/PlantId> ?plantId .
  
  ?workSchedule rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/WorkSchedule> .
  ?workSchedule <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/ShiftId> ?shiftId .
  
  FILTER(CONTAINS(STR(?facilityCenterID),"FC001")) 
  FILTER(CONTAINS(STR(?plantId),"FC001")) 
  FILTER(CONTAINS(STR(?workSchedule),"FC001")) 
  FILTER(CONTAINS(STR(?shiftId),"1")) 
}"""

NATURAL_LANGUAGE_RESPONSE_4 = """
Based on the data provided, there are several potential impacts that could occur if the worker turnout is less than the minimum number of workers in plant 'FC001' during shift 1. 

1. Delayed Processing Times: Each processing resource in plant FC001 requires a specific number of workers. For instance, the Motherboard Inspection and Top Half Assembly each require 4 workers, the CNC Machine, Etching Machine, Quality Check, and Packing each require 1 worker, and the Bottom Half Assembly requires 2 workers. If the worker turnout is less than these numbers, it could lead to delays in the processing times of these resources.

2. Impacted Outbound Delivery Times: The delay in processing times could subsequently impact the outbound delivery times. The delivery time for all shipments from plant FC001 is scheduled for '22/04/2024 18:00'. Any delay in processing could potentially push back this delivery time, affecting the logistics cycle time and potentially leading to late deliveries.

3. Increased Backlog: A reduced worker turnout could also lead to an increased backlog of products waiting to be processed, particularly in the Quality Check and Packing sections, which are typically the final stages in the production process. This could further delay the outbound delivery times.
This could lead to delays in the processing times of these resources, which could subsequently impact the outbound delivery times. Additionally, the Quality Check and Packing sections, which are typically the final stages in the production process, could also be affected due to a backlog of products waiting to be processed.

4. Potential Overtime Costs: If the existing staff have to work overtime to meet the processing requirements, this could lead to increased labor costs for plant FC001.

These impacts are immediate and could have a significant effect on the operations of plant FC001. It's crucial to ensure adequate worker turnout to maintain efficient processing times and ensure timely deliveries.
"""


NATURAL_QUERY_EXAMPLE_5="""The worker turnout for shift 1 in plant FC003 is 25, however the minimum expected worker count is 28. """

SPARQL_QUERY_EXAMPLE_5="""
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>

SELECT *
WHERE {
  ?processingTimeResource rdf:type <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/ProcessingTimesAndResources> .
  ?processingTimeResource <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/NumberOfWorkers> ?numberOfWorkers .
  ?processingTimeResource <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/MinNumberOfWorkers> ?minNumberOfWorkers .
  ?processingTimeResource <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/MaxNumberOfWorkers> ?maxNumberOfWorkers .
  ?processingTimeResource <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/PlantId> ?plantId .
}
 """

NATURAL_LANGUAGE_RESPONSE_5 = """
Bimpact1: lesser worker turnout than the minimum number of workers expected in the plant FC003 will impact the number of product sku 1454 manufactured for shift 1. 
The expected products of SKU 1454 manufactured today will decrease from 200 to 175 due to this allocation of workers. This will also impact delivery times of upcoming orders containing sku 1415.
 
Action1: Based on the data provided, here are some recommendations to manage the production process of SKU 1454 for shift 1 with a reduced number of workers in plant FC003.
 
Prioritize Tasks: Focus on the tasks that require more workers but have lesser processing time such as motherboard inspection, which has a processing time of around 2 minutes per unit and requires 6 workers. It is
recommended to reduce the worker count at motherboard inspection from 6 workers to 3 workers, which will result in the processing time increasing to 4 minutes per unit, but still allows for enough products of SKU 1454 to be produced in shift 1 and meet the required upcoming demand of SKU 
 
Impact 2 : Fewer worker turnout than the minimum number of workers expected in the plant FC003 will impact the movement times for products in shift 1 as these 3 workers were assigned to product movement. The expected movement time per product will increase from 3.50 minutes per product movement to 4.11 minutes due to this decrease in available workers. This will impact all outbound delivery times of orders within shift 1 by an average of 34.66 minutes delay per order. This will also cause Order #642 to not be completed by the planned dispatch time of 10:30am
 
Action: Based on the data provided, here are some recommendations to alleviate the increased product movement times for shift 1 with a reduced number of workers in plant FC003.
 
Shift Workers: Reallocate 1 worker from being assigned to work orders to being assigned to product movement. This will decrease the expected movement time per product movement within shift 1 from a 4.11 minutes per order to 3.89 minutes per product movement.
 
This will decrease the delay to planned dispatch times of all orders within shift 1 by an average of 14.54 minutes per order, which will allow Order #642 to be completed by the planned dispatch time.
"""


NATURAL_QUERY_EXAMPLE_6 = """At plant FC001, a total of 14 workers are scheduled to work. However, the number of workers decreased in 'Motherboard Inspection' equipment. What will be the impact in order to maintain efficient production?"""

NATURAL_LANGUAGE_RESPONSE_6 = """Based on the data provided, the 'Motherboard Inspection' equipment at plant FC001 is currently staffed with 4 workers. If the number of workers decreases, it could potentially impact the processing times and the number of units produced.

Impact 1: The decrease in workers could lead to an increase in processing times. Currently, the processing time for 'Motherboard Inspection' is not specified, but it's likely that fewer workers could slow down the process. This could impact the overall production efficiency and delay the manufacturing schedule.

Recommendation: to increase production at FC001, you can reallocate workers from one area to another. However, it's crucial to ensure that the maximum limit of workers in each area is not exceeded. For instance, the Etching Machine, Packing, Quality Check, and CNC Machine areas can only accommodate 1 worker each. The Motherboard Inspection area can accommodate up to 4 workers, the Bottom Half Assembly area up to 8 workers, and the Top Half Assembly area up to 12 workers.
"""
