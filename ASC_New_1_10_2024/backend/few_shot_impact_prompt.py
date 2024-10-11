NATURAL_QUERY_EXAMPLE_3 = """what is the negative on processing time if the equipment 'MotherBoardInspection_P2' has only 2 workers assigned which is less than minimum number of workers to complete the process.
"""
SPARQL_QUERY_EXAMPLE_3="""
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl: <http://www.w3.org/2002/07/owl#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
PREFIX scm: <tag:stardog:designer:final_scm_ttl:model:>

SELECT *
WHERE {
  ?resource scm:ObjectInstance "MotherBoardInspection_P2"^^xsd:string .
  ?resource scm:MinNumberOfWorkers ?minWorkers.
}
 """

NATURAL_QUERY_EXAMPLE_4="""What would be the delay in production for the Top Half Assembly at Plant P1 if the number of workers assigned is less than the minimum required number of workers, given the processing time normally varies between 18 to 22 hours?"""

SPARQL_QUERY_EXAMPLE_4="""
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl: <http://www.w3.org/2002/07/owl#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
PREFIX scm: <tag:stardog:designer:final_scm_ttl:model:>

SELECT *
WHERE {
  ?resource scm:ProcessingTime ?ProcessingTime .
}
"""

NATURAL_QUERY_EXAMPLE_5="""what will be the least amount of finished goods produced and how much processing time it will take if the total number of workers is 25 in plant id p3. here Random.Uniform(x,y) means it takes x to y minutes of processing time. example: random(1,3) means 1 to 3 minutes of time to complete a unit production. each worker's work schedule is 9 hours"""

SPARQL_QUERY_EXAMPLE_5="""
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl: <http://www.w3.org/2002/07/owl#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
PREFIX scm: <tag:stardog:designer:final_scm_ttl:model:>

SELECT *
WHERE {
  ?resource scm:NumberOfWorkers ?NumberOfWorkers .
  ?resource scm:ProcessingTime ?ProcessingTime .
  ?resource scm:MinNumberOfWorkers ?MinNumberOfWorkers .
  ?resource scm:MaxNumberOfWorkers ?MaxNumberOfWorkers .
}
"""