from extract_onto import main
from queries import get_answer_impact,get_answer_recommendation

def trigger_Impact_Agent():
    # input_file = 'stardog_output.ttl'
    input_file = "Ontology.ttl"
    # query = "what is the impact on production schedule if there are workers less than 'MinNumberOfWorkers' in Assembly2_P2.BottomHalfAssembly?"
    # query = "What would be the delay in production for the Top Half Assembly at Plant P1 if the number of workers assigned is less than the minimum required number of workers, given the processing time normally varies between 18 to 22 hours?"
    # working queries
    # query = "What could be the impact on production schedules if the number of workers at key workstations is either increased or decreased? "
    # query = "What would be the impact on processing time for the FC002_Bottom Half Assembly_ML2001 if the number of workers is more than the required?"
    # query = "Evaluate how changes in the number of workers at each workstation might impact processing times, assuming a linear relationship between workforce size and processing efficiency."
    # query = "impact on equipment capacity if number of workers assigned are less than required"
    # query = "Impact on work order completion if there are less number of workers are showed up than the required"
    # query = "impact on equipment capacity if equipment utilization is less"
    # query = "The normal worker turnout for shift 1 in plant P3 is 28, and each worker typically produces some assigned units per shift, leading to a total of certain units. Today, only 25 workers reported, which suggests a potential production of lesser units. Considering this reduction in workforce, analyze the potential impacts on production output, worker efficiency, and order fulfillment."
    # query = "impact on quantity of products produced in a day if the total number of workers is 20 in plant id P3 "
    # query = "what will be the least amount of finished goods produced and how much processing time it will take if the total number of workers is 4 in plant id FC003. here Random.Uniform(x,y) means it takes x to y minutes of processing time. example: random(1,3) means 1 to 3 minutes of time to complete a unit production. each worker's work schedule is 8 hours"
    # query = "what will be the minimum units of finished goods and maximum amount of finished goods produced and how much processing time it will take if the total number of workers is 20 in plant id p3. here Random.Uniform(x,y) means it takes x to y minutes of processing time. example: random(1,3) means 1 to 3 minutes of time to complete a unit production. each worker's work schedule is 9 hours"
    # query = "what will be the least amount of finished goods produced and how much processing time it will take if the total number of workers is 4 in plant id FC003."
    # query = "what are the recommendations to reduce the impact on products produced if the total number of workers is 25 in plant id p3 which is less than required"
    
    # query = "what are  the impact on products produced if the total number of workers is 4 in plant id FC003 which is less than required"
    
    # query = " what are the planned orders that can be completed for today if 0 workers turned out in qualitycheck"
    # query = "List the units manufactured in plant 'FC001' along with shifts , max and min number of workers?"
    # json_file = 'phase1&2.json'
    # query = "The worker turnout for shift 1 in plant FC003 is 25, however the minimum expected worker count is 28. "
    # query = "what is the impact on outbound delivery times in shift 1 if the worker turnout is less than the minimum number of workers in plant 'FC001'?"
    # query = "How many raw materials are required for production at FC001 today? What impacts will occur if there is a shortage?"
    # query = "If a worker calls off at FC001, how will it affect our prediction output?"
    # query="what is the impact on outbound delivery times in shift 1 if the worker turnout is less than the minimum number of workers in plant 'FC001'?"

    # query = "how to prevent or reduce the impact on outbound delivery times in shift 1 if the worker turnout is less than the minimum number of workers in plant 'FC002'?"
    # query = "What are the details of the Equipment used in the ManufacturingLineID at the Facility with the FacilityCode FC002?"
    query = "At plant FC001, a total of 14 workers are scheduled to work in all equipments. However, the number of workers is decreased to 13. What will be the impact of this?"
    json_file = "Ontology.json"
    output_file = 'output.ttl'
    main(input_file, query, json_file, output_file)
    # input = "What transportation routes and methods can minimize delivery times and costs?"
    # agentResponse = create_recommendation_agent(query=input)
    agentResponse = get_answer_impact(query)

    return agentResponse


response = trigger_Impact_Agent()

print(response)