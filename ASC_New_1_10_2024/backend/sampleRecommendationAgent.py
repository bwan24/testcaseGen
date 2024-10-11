from extract_onto import main
from queries import get_answer_impact,get_answer_recommendation

def trigger_Recommendation_Agent():
    # input_file = 'stardog_output.ttl'
    input_file = 'Ontology.ttl'
    # query = "what is the impact on production schedule if there are workers less than 'MinNumberOfWorkers' in FC002_Bottom Half Assembly_ML2001?"
    # query = "What would be the delay in production for the Top Half Assembly at Plant FC001 if the number of workers assigned is less than the minimum required number of workers, given the processing time normally varies between 18 to 22 hours?"
    # query = "What are the recommendations to reduce or prevent the impact on production schedules if the number of workers at key workstations is either increased or decreased? "
    # query = "what are the recommendations to prevent impact on equipment capacity if equipment utilization is less than expected"
    # query = "recommendations to prevent Impact on work order completion if there are less number of workers are showed up than the required"
    # query = "Make recommendations to the operator based on the following scenario details: The normal worker turnout for shift 1 in plant FC003 is 28, and each worker typically produces some assigned units per shift, leading to a total of certain units. Today, only 25 workers reported, which suggests a potential production of lesser units. Considering this reduction in workforce, analyze the potential impacts on production output, worker efficiency, and order fulfillment."
    # query = "Make recommendations to the operator based on the following scenario details: planned orders that can be completed for today if 0 workers turned out in qualitycheck"
    # query = "Make recommendations to the operator based on the following scenario details:The worker turnout for shift 1 in plant FC003 is 25, however the minimum expected worker count is 28."
    # query = "make recommendations to the operator based on following scenario: how to prevent or reduce the impact on outbound delivery times in shift 1 if the worker turnout is less than the minimum number of workers in plant 'FC001'?"
    # query = "make recommendation to the operator based on the following scenario: If a worker calls off at FC001, how will it affect our prediction output?"
    # query = "If the number of workers decreased in certain equipment means how can we reallocate the workers in all equipment according to its processing time in order to maintain efficient production?"
    # query = "At plant FC002, a total of 20 workers are scheduled to work at shift 1. However, the number of workers decreased in facility. What are the recommendations in order to maintain efficient production?"
    query = "At plant FC001, a total of 14 workers are scheduled to work at shift 1. However, the number of workers decreased in Facility. What will be the impact in order to maintain efficient production?"
    # query = "Is it possible to meet the totalBacklog quantity demand as per the orderPriority with the unit produced in plant FC001 even with a 10 workers decreased in the NumberOfWorkers from ProcessingTimesAndResources?"

    json_file = "Ontology.json"
    output_file = 'output.ttl'
    main(input_file, query, json_file, output_file)
    # input = "What transportation routes and methods can minimize delivery times and costs?"
    # agentResponse = create_recommendation_agent(query=input)
    # recommendation_response = get_answer_recommendation(question, impact_nl_response)
    agentResponse = get_answer_recommendation(query)
    return agentResponse


response = trigger_Recommendation_Agent()

print(response)