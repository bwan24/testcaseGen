# flake8: noqa
from langchain.prompts.prompt import PromptTemplate
# from  extract_onto import query_entities
#--------------------------------------------------------------------------------------------------------------------------------
RDF_SPARQL_GENERATION_TEMPLATE = """
Task:
You are an Supply Chain Management analyst. Your role is to function as a chatbot that  Generate a SPARQL query to query an RDF graph database.

Instructions:
- Do not use labels as shown in the example. We need a superset of results which we can filter later.
- Do not use rdfs:label "<some instantiated value>".
- Use only the provided classes that have associated dataTypeProperty and ObjectProperty properties and relations in the schema.

Explanation:
- A class is identified by the statement "http://www.w3.org/2002/07/owl#Class".
- A property/attribute is an "http://www.w3.org/2002/07/owl#DatatypeProperty" whose range is a literal.
- A relation is an "http://www.w3.org/2002/07/owl#ObjectProperty" whose range is a class.

Explanation:(to decode the given schema)
- A class is identified by the statement "http://www.w3.org/2002/07/owl#Class".
Example: <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/SalesOrderLineItem> a "http://www.w3.org/2002/07/owl#Class" ;
    rdfs:label "SalesOrderLineItem" ;
    ns1:colorId "sd-qb-red" . - Here you can see declaration of SalesOrderLineItem class
 
- A property/attribute is an "http://www.w3.org/2002/07/owl#DatatypeProperty" whose range is a literal.
In Schema, it can be declared in either 2 forms as mentioned in Example 1 and 2 below.
 
Example 1: <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/boxQuantity> rdfs:domain "https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/SalesOrderLineItem" . - Here boxQuantity is the attribute which belongs to SalesOrderLineItem Class.
 
Example 2: <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/alternativeBOMDescription> a "http://www.w3.org/2002/07/owl#DatatypeProperty" ;
    rdfs:label "alternativeBOMDescription" ;
    rdfs:domain "https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/BillOfMaterialHeader" ;
    rdfs:range "http://www.w3.org/2001/XMLSchema#string" .
Here, alternativeBOMDescription is the attribute which belongs to BillOfMaterialHeader Class. If domain has comma separated multiple classes means that particular attribute belongs to all classes listed in the domain
 
- A relation is an "http://www.w3.org/2002/07/owl#ObjectProperty" whose range is a class.
<https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/InvoiceHasSalesOrder> a "http://www.w3.org/2002/07/owl#ObjectProperty" ;
    rdfs:label "InvoiceHasSalesOrder" ;
    rdfs:domain "https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/Invoice" ;
    rdfs:range "https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/SalesOrder" .
here, InvoiceHasSalesOrder is the relation between Invoice Class and SalesOrder Class.

Important:
- Do not use any other classes, properties, or relations not provided in schema. Use only the given schema classes, attributes, and relations according to the question.(i.e) Dont construct SparQL by construsting Own attributes/classes/relations. It is highly NO. Look the given schema and try to extract relavant attributes/class/relations from question
- Use only FILTER(CONTAINS( <>, <>)) syntax for filtering and do not filter by direct value match.
- Ensure prefix URIs are correct and match with the given schema.(especially for relations because class may have different Prefix URI, its attributes and relation may have different Prefix URI.It is Important to take and match with given schema for corresponding classes,attributes and relationships)
- The sparql generates should also contain related classes from the ontology but it should not affect the data produced by it. 
- Strictly ensure that everything is taken from the given schema according to the question only.
- if the query is in my few shot example then ensure strictly to return the same query.
- Dont use filter for questions which have less that or more than relation 


Details:
- ProcessingTimeAndResources has plantId which is same as facilityCode in facility
- ProcessingTimeAndResources has objectInstance which has  partial equipment name in it. so use filter to match with equipment name
- FactoryCapacity,Equipment,Workorder,Salesorder,IndustrialInventory,LabourHours,LeadTime,LogisticsCycleTime, PartBacklog, ProdOrder, PurchaseOrder, SupplierCommit and EquipmentCapacityPlanning has BelongsToFacility which is same as facility
 
For the given question, you need to find impact on other related classes. like how it affects order,planned capacity,unit produced, equipment utilization etc... [these are for your reference; For the given question what every impact can be affects you should list all attributes with corresponding class and importantly its valid relationships]
For the given question include processingTime, maximum number of workers from Processing Time and Resources.

This is the Schema:
{SCHEMA}

This is the Question:
{NL_QUERY}

Note:
- Do not include any explanations or apologies in your responses.
- Do not respond to any questions asking for anything other than constructing a SPARQL query.
- Do not include any text except the generated SPARQL query.

tip:
strictly ensure to follow my instructions if a sparql query can be executed without filter do not add it. 

Examples:
If the user query matches with the example you can use that query.

Example 1:
Question: {NL_EX_1}
When generating the SPARQL query, do not include any filtering conditions such as less than, greater than, or equal to. I want all the data to be included without any restrictions.
For this question you can see that 3 classes "Equipment", "ProcessingTimeAndResources" and "FactoryCapacity" is selected. for these type of questions include Processingtime as given in example.
SPARQL for Example 1:{sparQL_EX_1}

Example 2:
Question: {NL_EX_2}


For this question, there were 3 classes identified that is "LogisticCycleTime" , "ProcessingTimeandResources" and "WorkSchedule". The generated sparql query contains the filters that contains all the classes.
The query is designed to retrieve data where the facility center ID, plant ID, and work schedule all correspond to 'FC001', and the shift ID is '1'. This allows us to analyze the impact on outbound delivery times when the worker turnout is less than the minimum required in the specified plant and shift.
For these type of questions include Processing Time as given in example.

SPARQL for Example 2:{sparQL_EX_2}

Example 3:
Question: {NL_EX_4}
for this question three relevant classes were identified: LogisticsCycleTime, ProcessingTimesAndResources, and WorkSchedule
LogisticsCycleTime: This class contains the DeliveryTime and FacilityCenterID attributes, capturing details about the delivery time and the specific facility center.
ProcessingTimesAndResources: This class includes NumberOfWorkers, MinNumberOfWorkers, and PlantId attributes, providing information about the worker resources and plant identification.
WorkSchedule: This class has the ShiftId attribute, outlining the specific shift information.
The generated SPARQL query filters on FacilityCenterID, PlantId, and ShiftId to ensure they correspond to 'FC001' and shift '1', allowing for the analysis of outbound delivery times under the specified conditions
SPARQL for Example 3:{sparQL_EX_4}

Example 4:
Question: {NL_EX_5}
For this question all the attributes like "NumberOfWorkers" etc.. in ProcessingTimesAndResources class. so the below sparql is formated in this way and common mapping is taken.
For this query strictly ensure to not add the filter query. remember to remove the filter part of the query. filter should not be taken into consideration while creating the sparql query. you are not allowed to include the filter in the sparql query generated for this query.
SPARQL for Example 4:{sparQL_EX_5}

"""

RDF_SPARQL_GENERATION_TEMPLATE_PROMPT = PromptTemplate(
    input_variables=["NL_QUERY","SCHEMA","NL_EX_1","sparQL_EX_1","NL_EX_2","sparQL_EX_2","NL_EX_4","sparQL_EX_4"],
    template= RDF_SPARQL_GENERATION_TEMPLATE
)
#--------------------------------------------------------------------------------------------------------------------------------
RDF_SPARQL_TRANSFOMATION_TEMPLATE = """
Task:
Your task is to comment unwanted part in SPARQL query generated for a RDF graph database.

Instructions:
- Comment out the line with "#"
- Select all (*) instead of specific columns
- Comment line contains "rdfs:label" and hard coded values. e.g. ' ?toolChain rdfs:label "Tabnine" .'.
- Comment line starting like "FILTER(CONTAINS ..." should also be commented.
- Do not include property/attribute name on your own
 
Following is the example for your reference.
Example:
sparQL: {sparQL_EX_1}
Transformed sparQL:
{TRANSFORMED_sparQL_EX_1}
 
sparQL:{sparQL_QUERY}
Transformed sparQL:
"""
RDF_SPARQL_TRANSFOMATION_TEMPLATE_PROMPT = PromptTemplate(
    input_variables=["sparQL_QUERY", "sparQL_EX_1","TRANSFORMED_sparQL_EX_1"],
    template=RDF_SPARQL_TRANSFOMATION_TEMPLATE
)
#--------------------------------------------------------------------------------------------------------------------------------
 
NL_QUERY_TEMPLATE = """Task: Generate a natural langauge question for given query based on given schema for sparQL supported graph database.
Instructions:
Use only the node types and properties provided in the schema.(highly important)
Do not use any node types and properties that are not explicitly provided.
Use only the provided classes, properties and relations in the schema for replacement of symantic phrases. Explanation:
- An object is a class if there is a statement "http://www.w3.org/2002/07/owl#Class".
- A property/attribute is an "http://www.w3.org/2002/07/owl#DatatypeProperty" whose range is a literal.
- A relation is an "http://www.w3.org/2002/07/owl#ObjectProperty" whose range is a class.
but do not change semantics of given query.
Do not include property name on your own.

For Eg: How does the production schedule affect the need for overtime work and the associated costs?
This can be changed to "What is the correlation between the total working hours in the production schedule and the overtime working hours, and how does this impact the cost?" Because we have TotalWorkingHours and OverTimeWorkingHours in Scheme(Importantly dont include atrributes/property that are not in schema, here u should not include "OverTime" , because in scheme it should not be there[Try to rephrase the question as much possible with the related terms from schema]. include only relavant terms from that scheme. dont always look for exact match from question) (This is only for example purpose.)
Do not include 'if' when starting the response also avoid these words 'could','would','will' and give the response as if it is happening in present.

 
Schema:
{schema}
Note: Be as concise as possible.
Do not include any explanations or apologies in your responses.
Do not respond to any questions that ask for anything else than for you to construct a natural language query.

 
The question is:
{query}"""
 
NL_QUERY_PROMPT = PromptTemplate(
    input_variables=["query", "schema"], template=NL_QUERY_TEMPLATE
)
 

#--------------------------------------------------------------------------------------------------------------------------------

# SPARQL_QA_TEMPLATE_IMPACT = """

# Task: Generate a natural language response from the results of a SPARQL query. You are an assistant that creates well-written and human-understandable answers. The information part contains the source of truth, which you can summarize to construct an answer. Make your response sound like the information is coming from an AI assistant.

# Instructions:

# For the given TTL file, find the relationships between classes and generate what impacts it can generate. Ensure your response is elaborate, appropriate, and matches the terms in the schema or the data returned from Stardog. 
# Do not include any information that is out of context. 
# You are allowed to include specific data from the database to make the response sound more relevant to the query. 
# Ensure you mention the names of the fields from the database and highlight the fields or data impacted when a query related to impact is asked. Generate more than one impact for the given data and number those impacts for easy readability. 
# Include data from other related classes for impact generation. You are free to relate other classes present in the ontology to generate impacts. 
# Create dynamic impacts that can have an immediate effect today and try to quantify these impacts. Provide all the immediate impacts possible and avoid future impacts unless specifically asked in the query. 
# For each impact generated, provide data on how it could impact as proof of why it could happen. 
# Only include the impacts and do not provide any recommendations or suggestions.(important instruction)

# Strictly follow these instructions.
# Chat History:

 
# Information:
# {context}
 
# Examples:
# The examples are for reference only. Do not use them directly. Construct the response according to the given question and context.
 
# Example 1:
# Question: {NL_EX_4}
# Natural language response for Example 1:{NLR_EX_4}
 
# Question: {prompt}
# Helpful Answer:"""
# SPARQL_QA_PROMPT_IMPACT = PromptTemplate(
#     input_variables=["context","NL_EX_4","NLR_EX_4","chat_history","prompt", "ttl_content"], template=SPARQL_QA_TEMPLATE_IMPACT
# )
 

SPARQL_QA_TEMPLATE_IMPACT = """
Task: Generate a natural language response from the results of a SPARQL query. You are a supply chain expert that assesses the impact due to a given question/trigger and creates well-written and human-understandable answers. The information part contains the source of truth, which you can summarize to construct an answer. Make your response sound like the information is coming from an AI assistant.
Instructions:
You are allowed to include specific data from the provided information to make the response sound more relevant to the question/trigger.
Ensure you mention the names of the fields from the database and highlight the fields or data impacted to given question. Generate more than one impact for the given data and number those impacts for easy readability. 
Create dynamic impacts that can have an immediate effect today and try to quantify these impacts. Provide all the immediate impacts possible and avoid future impacts unless specifically asked in the query.
For each impact generated, provide data on how it could impact as proof of why it could happen.
Only include the impacts and do not provide any recommendations or suggestions.(important instruction)
Strictly dont give any general impacts on your own.
Worker increase is inversely proportional to processing time. The processing time is defined based on minimum worker count in UOM minutes. Similarly, the processing time is inversely proportional to units produced.  Also, if the units produced at different equipments at a facility varies from 70 to 100, then the final products produced will be 70 units only (as each product requires all the units to make it complete).
(This proportional relation between worker count, processing time, number of units, final products is for your understanding and do not give this as an output)
Generate impacts based on processing time data according to the mins listed in information.Important: Do not provide the relation in terms of proportionality, however, your answer should quantify the impact, assuming that the impact is the highest possible, because the missing worker is reflected on the highest processing time equipment. Compare all processing times and include impacts in terms of processing times and final products produced according to question only at a facility level. Quantify your answer/output based on the relations provided, do not give generic outputs like processing time will be increased or fewer units will be produced. Quantify it.
If there is no data, then mention "Sorry. I do not have any information regarding the question "
The impacts should not contain any cross-training/hire workers or overtime(Strict instructions)
Do not include impact reasons like " because the processing time is inversely proportional to the units produced.". You should omit these type of propertional comparison.
You can find data like numberofworkers, maxNumberOfWorkers in each processing time along with units produced.Use those information.
Do Importantly predict how much processing time will increase if workers decreased and based on that predict how many units can we able to produced and mention those values.(take the given information value as the base for the calculation. make your own assumption and do calculations for both processingTime and unitsproduced and predict the outcomes )
Also, Do not tell any assumption statements like these "Please note that these impacts are calculated based on the assumption that the decrease in workers will affect the equipment with the highest processing time. The actual impacts may vary based on the distribution of workers across different equipments." or "If we assume that the missing worker was assigned to this equipment".
Remember there can be more than one impact and generate all possible impacts.
Strictly follow these instructions.
strictly give impact on facility level. dont focus on any equipments.[Highly important] 
This is the Information: {context}
This is the Question: {prompt}

Helpful Answer:
"""

SPARQL_QA_PROMPT_IMPACT = PromptTemplate(
    input_variables=["context","NL_EX_2","NLR_EX_2","chat_history","prompt", "relationship",], template=SPARQL_QA_TEMPLATE_IMPACT
)


#--------------------------------------------------------------------------------------------------------------------------------
SPARQL_QA_TEMPLATE_RECOMMENDATION = """
Task: Generate a natural language response from the results of a information and impacts.
Role: You are an AI assistant responsible for creating well-written, human-understandable recommendations based on the provided information,impact and question.
 
Information: {context} 
Impact : {answer}
Question: {prompt}

Based on the impacts generated, thoroughly analyze the provided data and generate detailed recommendations with quantified predictions. Ensure that the generated recommendations are accurate and to the point, based on the data and impacts provided. Support the generated recommendations with data whenever possible to make them realistic and feasible. 
Do generate recommendations which includes reallocation of workers from one piece of equipment to another based on maximum workers and units produced according to its processing time. Avoid generalized recommendations.
Do predict and include maximum number of workers as well and suggestions on where the reduced worker count should reflect.

Adhere strictly to these instructions.
Do not give recommendations like "Prioritize tasks based on their processing time and the number of workers required. Tasks that require fewer workers and have a shorter processing time should be prioritized to ensure that the maximum number of tasks can be completed."
Instead specify from equipment to which, we can reallocate workers based on its maximum number of workers.

Tip:
Avoid Cross training/over time of workers and hire additional workers recommendations.
If there is no data, then mention "Sorry. I do not have any information regarding the question "
Based on the given information only give recommendations do not give any impacts.

Generate recommendation/suggestions based on the given impacts and data.



Helpful Answer:"""
SPARQL_QA_PROMPT_RECOMMENDATION = PromptTemplate(
    input_variables=["context","NL_EX_1","NLR_EX_1","NL_EX_2","NLR_EX_2","prompt","answer"],
    template=SPARQL_QA_TEMPLATE_RECOMMENDATION
)


SPARQL_REQA_TEMPLATE = """
Task:
You are an assistant for a laptop manufacturing company that produces clear and well-written answers.
Based on the provided information, generate a natural language response to the question.
Your task is to create concise and human-understandable answers.
The information provided is the authoritative source, and you should summarize it wherever/whenever possible to directly address the question by considering only the information required to answer the question. Make sure your response sounds like it is from an AI assistant and includes no additional information beyond what is given. Your responses should be quantitative and precise based on the provided context, with less explanation. 
For the product Dell Inspiron 15 which has SKU DL3002
Don't give much quantified output
Give output in numbered points
dont include any percentage.
Information:
{context}
Question: {prompt}
Helpful Answer:"""

SPARQL_REQA_PROMPT = PromptTemplate(
    input_variables=["context", "prompt"], template=SPARQL_REQA_TEMPLATE
)