import copy
import json
from prompts.test_step_prompt import test_step_generate, test_step_end2end
from sessions.retrieve_element import retrieve_element
from model import QwenModel
from utils.utils import prase_tag_answer
from prompts.ui_prompt import qwen_vl, copilot_qwen_vl, qwen_vl_function, copilot_function


def get_test_step_prompt(test_scenario, elements):
    return test_step_generate.format(test_scenario=test_scenario, elements=elements)


def get_test_step_end2end_prompt():
    return test_step_end2end


def generate_test_step(model, scenario_dict, dump=True):
    test_scenarios = []
    test_steps = copy.deepcopy(scenario_dict)
    for depen, depen_test in scenario_dict.items():
        for index, goal in enumerate(depen_test):
            print(goal['test_goal'])
            scenario_list = goal['test_scenario']
            test_scenarios.append(scenario_list)
            scenario_str = '\n'.join(scenario_list)
            elements = retrieve_element(model, ui=copilot_function, query=scenario_str)
            input_prompt = get_test_step_prompt(scenario_str, elements)
            step = model.generate(input_prompt)
            print(step)
            test_step = prase_tag_answer(step, 'test_step')
            print(test_step)
            test_steps[depen][index]['test_step'] = test_step
    if dump:
        json.dump(test_steps, open('test_case_generation/result_qwen_copilot_function/test_step.json', 'w'), indent=4, ensure_ascii=False)
    return test_steps


def generate_test_step_end2end(model, dump=True):
    test_steps = {'test_steps': []}
    resp = model.generate(get_test_step_end2end_prompt())
    test_step = prase_tag_answer(resp['content'], 'test_step')
    print(test_step)
    test_steps['test_steps'].append(test_step)
    if dump:
        json.dump(test_steps, open('test_case_generation/results/test_step_end2end.json', 'w'), indent=4, ensure_ascii=False)
    return test_steps


if __name__ == '__main__':
    model = QwenModel()
    generate_test_step(model)
    # generate_test_step_end2end(model)
