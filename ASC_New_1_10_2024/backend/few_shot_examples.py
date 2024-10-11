NATURAL_QUERY_EXAMPLE_1 = """What is the estimated productivity of customers who are associated with the vendor VN1003?
"""
SPARQL_QUERY_EXAMPLE_1="""
PREFIX : <http://api.stardog.com/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?result
WHERE {
  ?customer :associatedWith ?vendor .
  ?vendor rdfs:label "VN1003" .
  ?customer :hasEstimatedProductivity ?result .
}
 """

NATURAL_QUERY_EXAMPLE_2="""What are the psnt whose total inventory quantity is 120?"""

SPARQL_QUERY_EXAMPLE_2="""
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl: <http://www.w3.org/2002/07/owl#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
PREFIX scm: <https://spec.industrialontologies.org/ontology/supplychain/SupplyChainReferenceOntology/>

SELECT ?psnt
WHERE {
  ?psnt scm:totalInventoryQuantity "120"^^xsd:integer .
}"""

SPARQL_EXAMPLE_1="""
PREFIX : <http://api.stardog.com/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?result
WHERE {
  ?customer :associatedWith ?vendor .
  ?vendor rdfs:label "VN1003" .
  ?customer :hasEstimatedProductivity ?result .
}
 """

TRANSFORMED_SPARQL_EXAMPLE_1="""

PREFIX : <http://api.stardog.com/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT *
WHERE {
  ?customer :associatedWith ?vendor .
#  ?vendor rdfs:label "VN1003" .
  ?customer :hasEstimatedProductivity ?result .
}
"""