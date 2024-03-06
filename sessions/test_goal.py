import json
from utils.qwen_api import QwenApiModel
from utils.model import QwenModel
from prompts.test_goal_prompt import test_goal_aggregate, test_goal_function, \
    test_goal_redundancy, test_goal_generate, test_goal_split, business_flow, business_flow_opt, \
    business_flow2, business_flow_opt2, test_goal_generate_from_function, test_goal_generate_will_all
from utils.utils import prase_tag_answer
from sessions.retrieve_element import retrieve_element
from prompts.ui_prompt import qwen_vl, copilot_qwen_vl, qwen_vl_function, copilot_function


def get_business_flow_prompt():
    return business_flow


def get_business_flow_check_prompt(business_flow: list):
    return business_flow_opt.format(business_flow=str(business_flow))
    

def get_generate_prompt(elements: str, dependency: str=None):
    '''
    生成test goals
    '''
    # generate_prompt = test_goal_generate.format(business_functions=str(business_functions))
    # generate_prompt = test_goal_generate.format(business_flow=str(business_flow))
    generate_prompt = test_goal_generate.format(elements=elements, dependency=dependency)
    return generate_prompt


def get_generate_prompt_with_allelements(dependency: str=None):
    generate_prompt = test_goal_generate_will_all.format(dependency=dependency)
    return generate_prompt


def get_function_prompt(business_functions: list, test_goal: str):
    '''
    生成的test goal对应的function
    '''
    # function_prompt = test_goal_function.format(business_functions=str(business_functions), test_goal=test_goal)
    function_prompt = test_goal_function.format(test_goal=test_goal)
    return function_prompt


def get_redundancy_prompt(business_functions: list, test_goals: list):
    '''
    两个test goal是否冗余
    '''
    assert len(test_goals) == 2
    redundancy_prompt = test_goal_redundancy.format(business_functions=str(business_functions), test_goals=str(test_goals))
    return redundancy_prompt


def get_aggregate_prompt(business_functions: list, test_goals: list):
    '''
    将两个test goals聚合成一个test goal
    '''
    assert len(test_goals) == 2
    aggregate_prompt = test_goal_aggregate.format(business_functions=str(business_functions), test_goals=str(test_goals))
    return aggregate_prompt


def get_split_prompt(business_functions: list, test_goal: str):
    '''
    将一个test goal拆分成两个test goals
    '''
    split_prompt = test_goal_split.format(business_functions=str(business_functions), test_goal=test_goal)
    return split_prompt



# tg = open('test_case_generation/test_goal/goals.json', 'r')
# test_goals = json.load(tg)

# print(model.get_response_texts(model.query(business_flow2)))
# print(model.get_response_texts(model.query(business_flow_opt2)))


# business_flow = model.get_response_texts(model.query(get_business_flow_prompt()))
# print(business_flow)
# business_flow_text = prase_tag_answer(business_flow[0], "function")
# print(business_flow_text)

def generate_test_goal_with_function(model, dump=True):
    bf =  open('test_case_generation/results/functions.json', 'r')
    business_functions = json.load(bf)
    print(business_functions['function'])
    test_goals = {}
    
    for function in business_functions['function']:
        print(function)
        element_info = retrieve_element(model, ui=copilot_qwen_vl, query=function)
        print(element_info)
        test_goal_text = model.generate(test_goal_generate_from_function.format(function=function, elements=element_info))
        test_goals_list = prase_tag_answer(test_goal_text['content'], 'test_goal')
        print(test_goals_list)
        test_goals[str(function)] = test_goals_list
    if dump:
        with open('test_case_generation/results/goals_from_function.json', 'w') as f:
            json.dump(test_goals, f, ensure_ascii=False, indent=4)


def generate_test_goals(model, dependency_list: list, dump: bool=False):
    """
    给定一个依赖关系，检索这个依赖关系相关的页面信息，一次生成一个依赖关系的test goal
    """
    test_goals = {}
    for dependency in dependency_list:
        element_info = retrieve_element(model, ui=copilot_function, query=dependency)
        print(dependency, '\n', element_info)
        test_goal_text = model.generate(get_generate_prompt(elements=element_info, dependency=dependency))
        test_goals_list = prase_tag_answer(test_goal_text, 'test_goal')
        test_goals[dependency] = test_goals_list
        print(dependency)
        print(test_goals_list)
    if dump:
        with open('test_case_generation/result_qwen_copilot_function/goals.json', 'w') as f:
            json.dump(test_goals, f, ensure_ascii=False, indent=4)
    return test_goals


def generate_test_goals_all(model, dependency_list: list, dump: bool=False):
    """
    给定整个页面的信息，每次生成一个依赖关系的test goal
    """
    test_goals = {}
    for dependency in dependency_list:
        test_goal_text = model.generate(get_generate_prompt_with_allelements(dependency=dependency))
        test_goals_list = prase_tag_answer(test_goal_text['content'], 'test_goal')
        test_goals[dependency] = test_goals_list
        print(dependency)
        print(test_goals_list)
    if dump:
        with open('test_case_generation/result_ui/goals_all.json', 'w') as f:
            json.dump(test_goals, f, ensure_ascii=False, indent=4)
    return test_goals


# scenario_text = model.get_response_texts(model.query(test_scenario.format(test_goal=goal)))
# scenario_list = prase_tag_answer(scenario_text[0], 'test_context')
# for sce_idx, context in enumerate(scenario_list):
#     print(idx+1, '.', sce_idx+1)
#     print(context)

# for i in range(len(test_goals_list)-1):
#     for j in range(i+1, len(test_goals_list)):
#         redundancy_prompt = get_redundancy_prompt(business_functions['function'], [test_goals_list[i], test_goals_list[j]])
#         print(test_goals_list[i], '\n', test_goals_list[j])
#         print(model.get_response_texts(model.query(redundancy_prompt)))
#         print()

# for goal in test_goals_list:
#     function_prompt = get_function_prompt(business_functions['function'], goal)
#     print(goal)
#     print(model.get_response_texts(model.query(function_prompt)))


if __name__ == "__main__":
    model = QwenModel()
    model2 = QwenApiModel()
    depen_file = open('test_case_generation/result_qwen_copilot_function/dependencies.json', 'r')
    dependency_list = json.load(depen_file)['dependency']
    test_goals = generate_test_goals(model2, dependency_list, dump=True)
    # test_goals = generate_test_goal_with_function(model, dump=True)
