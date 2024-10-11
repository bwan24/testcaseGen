# flake8: noqa
from langchain.prompts.prompt import PromptTemplate
 
#--------------------------------------------------------------------------------------------------------------------------------
RDF_SPARQL_GENERATION_TEMPLATE = """
Task:
You are an Supply Chain Management analyst. Your role is to function as a chatbot that Generate a SPARQL query to query an RDF graph database.
 
Instructions:
- Do not use labels as shown in the example. We need a superset of results which we can filter later.
- Use only the provided classes that have associated dataTypeProperty and ObjectProperty properties and relations in the schema.
 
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
- Strictly Ensure prefix URIs are correct and match with the given schema.
- Strictly ensure that everything is taken from the given schema according to the question only.
- Remember to consider the correct objectProperty from the given schema.
- When generating SPARQL queries, ensure that each class is properly declared with `rdf:type` before using its attributes or relationships. If multiple class attributes or relationships are needed, declare each class explicitly and use the corresponding class identifier for its specific attributes or relationships.
- Ensure the chosen objectproperty mapping matches for taken classes in sparql(Dont generate sparql with wrong mapping of classes)
 
This is the Schema:
{SCHEMA}
 
This is the Question:
{NL_QUERY}
 
Note:
- Do not include any explanations or apologies in your responses.
- Do not respond to any questions asking for anything other than constructing a SPARQL query.
- Do not include any text except the generated SPARQL query.
 
Examples:
The examples are for reference only. Do not use them directly. Construct SPARQL queries according to the given question and schema.
 
Example 1:
Question: {NL_EX_1}
For this question, list all regions and Carriers in Invoice class because those 2 attributes required for question are in invoice, Then filtering it for the specified value "REG1007".
 
SPARQL for Example 1:{sparQL_EX_1}
 
Example 2:
Question: {NL_EX_2}
For this question, backlog status is the attribute from partBacklog class. and belongsToFacility is used to match FC001 and then hasItem is taken beacuse it is the only relation between partbacklog and Product ,Then skos:description from product is used because this contains "Dell Inspiron 15 model" product model.
 
SPARQL for Example 2:{sparQL_EX_2}
 
Example 3:
Question: {NL_EX_4}
For this question "units produced" attribute is in factory capacity class and other attributed like "NumberOfWorkers" etc.. in ProcessingTimesAndResources class. so the below sparql is formated in this way and ( belongsToFacility" is the relation ObjectProperty between factoryCapacity and Facility.) so this mapping is taken.
SPARQL for Example 3:{sparQL_EX_4}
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
Use only the provided classes, properties and relations in the schema for replacement of symantic phrases.
Choose the most relevant properties,its corresponding classes and relations from the schema for replacement of symantic phrases.
 Explanation:
- An object is a class if there is a statement "http://www.w3.org/2002/07/owl#Class".
- A property/attribute is an "http://www.w3.org/2002/07/owl#DatatypeProperty" whose range is a literal.
- A relation is an "http://www.w3.org/2002/07/owl#ObjectProperty" whose range is a class.
but do not change semantics of given query.
Do not include property name on your own.
 
For Eg:
Question 1: How does the production schedule affect the need for overtime work ?
This can be changed to "What is the correlation between the total working hours in the production schedule and the overtime working hours?" Because we have TotalWorkingHours and OverTimeWorkingHours in Scheme(Importantly dont include atrributes/property that are not in schema, here u should not include "OverTime" , because in scheme it should not be there[Try to rephrase the question as much possible with the related terms from schema]. include only relavant terms from given scheme. dont always look for exact match from question) (This is only for example purpose.)
[Highly Important- Dont include/rephrase on your own]
 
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
 
SPARQL_QA_TEMPLATE = """Task: Generate a natural language response from the results of a SPARQL query.
You are an assistant that creates well-written and human understandable answers.
The information part contains the source of truth, which you can summarize to construct an answer.
Make your response sound like the information is coming from an AI assistant, but don't add any other information than the one provided. Ignore any keywords related to Today/Tomorrow or any timeline and consider the information provided to contain the necessary data for that timeline.
Information:
{context}
 
Question: {prompt}
Helpful Answer:"""
SPARQL_QA_PROMPT = PromptTemplate(
    input_variables=["context", "prompt"], template=SPARQL_QA_TEMPLATE
)
#------------------------------------------------------------------------------------------------------------------------------------------------

SPARQL_REQA_TEMPLATE = """
Task: 
You are an assistant for a laptop manufacturing company that produces clear and well-written answers.
Based on the provided information, generate a natural language response to the question.
Your task is to create concise and human-understandable answers.
The information provided is the authoritative source, and you should summarize it wherever/whenever possible to directly address the question by considering only the information required to answer the question. Make sure your response sounds like it is from an AI assistant and includes no additional information beyond what is given.
Each equipment within facility produces a specific part that combines to make one complete unit, then the total number of complete units produced would be based on the equipment with the lowest production capacity.
If the information contains any date from the past, Replace it with tomorrow's date.
Consider the units as below for different scenarios:
1.ProcessingTime - mins
2. Anything related to cost, the UOM should be $
3. Number of units specified in equipment capacity planning are for 1 day
4. For others like LeadTime, TotalCycleTime etc.. - hours

Information:
{context}
 
Question: {prompt}
Helpful Answer:"""

SPARQL_REQA_PROMPT = PromptTemplate(
    input_variables=["context", "prompt"], template=SPARQL_REQA_TEMPLATE
)
