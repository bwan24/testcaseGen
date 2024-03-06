import json
from tqdm import tqdm
from model import QwenModel, EmbeddingModel, BGELargeZH, BGERerenkerLarge, EmbeddingOperation
from prompts.test_scenario_prompt import test_scenario, test_scenario_review, test_scenario_all
from prompts.test_goal_prompt import test_goal_review
from sessions.retrieve_element import retrieve_element
from utils.utils import prase_tag_answer
from prompts.ui_prompt import qwen_vl, copilot_qwen_vl, qwen_vl_function, copilot_function


def get_test_scenario_prompt(elements: str, test_goal: str):
    test_scenario_prompt = test_scenario.format(elements=elements, test_goal=test_goal)
    return test_scenario_prompt


def get_test_scenario_prompt_all(test_goal: str):
    test_scenario_prompt = test_scenario_all.format(test_goal=test_goal)
    return test_scenario_prompt


def get_test_scenario_review_prompt(elements: str, test_scenario: str):
    test_scenario_review_prompt = test_scenario_review.format(test_scenario=test_scenario)
    return test_scenario_review_prompt

        
def generate_test_scenario(model, test_goals, dump=True):
    """
    给定一个test goal，检索其相关的页面元素信息，为每一个test goal设计test scenario
    """
    test_scenario = {}
    scenarios_list = []
    for dependency, test_goals in tqdm(zip(test_goals.keys(), test_goals.values())):
        print(dependency)
        goal_to_scenarios = []
        for test_goal in test_goals:
            print(test_goal)
            element_info = retrieve_element(model, ui=copilot_function, query=test_goal)
            test_scenario_prompt = get_test_scenario_prompt(element_info, test_goal)
            test_scenarios = model.generate(test_scenario_prompt)
            print(test_scenarios)
            test_scenario_list = prase_tag_answer(test_scenarios, 'test_scenario')
            print(test_scenario_list)
            scenarios_list.extend(test_scenario_list)
            goal_to_scenarios.append({'test_goal': test_goal, 'test_scenario': test_scenario_list})
        test_scenario[dependency] = goal_to_scenarios
    if dump:
        with open('test_case_generation/result_qwen_copilot_function/scenarios.json', 'w') as f:
            json.dump(test_scenario, f, ensure_ascii=False, indent=4)
    return scenarios_list


def generate_test_scenario_all(model, test_goals, dump=True):
    """
    给定整个页面的的信息，为每一个test goal设计test scenariso
    """
    test_scenario = {}
    scenarios_list = []
    for dependency, test_goals in tqdm(zip(test_goals.keys(), test_goals.values())):
        print(dependency)
        goal_to_scenarios = []
        for test_goal in test_goals:
            print(test_goal)
            test_scenario_prompt = get_test_scenario_prompt_all(test_goal)
            test_scenarios = model.generate(test_scenario_prompt)
            print(test_scenarios['content'])
            test_scenario_list = prase_tag_answer(test_scenarios['content'], 'test_scenario')
            print(test_scenario_list)
            scenarios_list.extend(test_scenario_list)
            goal_to_scenarios.append({'test_goal': test_goal, 'test_scenario': test_scenario_list})
        test_scenario[dependency] = goal_to_scenarios
    if dump:
        with open('test_case_generation/results/scenarios_all.json', 'w') as f:
            json.dump(test_scenario, f, ensure_ascii=False, indent=4)
    return scenarios_list


def generate_goal_review(model, test_goals):
    for dependency, test_goals in tqdm(zip(test_goals.keys(), test_goals.values())):
        print(dependency)
        print(test_goals)
        review_prompt = test_goal_review.format(dependency=dependency, test_goals=str(test_goals))
        reviews = model.generate(review_prompt)
        print(reviews['content'])


def remove_redundance(model, embed_model: EmbeddingModel, test_scenarios: list, n_clusters: int):
    embed_operation = EmbeddingOperation()
    embeds = embed_model.encode_batch(test_scenarios)
    cluster_result = embed_operation.clustering(embeds, n_clusters-4)
    scenario_cluster = {}
    for idx, cluster in enumerate(cluster_result[1]):
        cluster_key = str(cluster)
        if cluster_key not in scenario_cluster:
            scenario_cluster[cluster_key] = [test_scenarios[idx]]
        else:
            scenario_cluster[cluster_key].append(test_scenarios[idx])
    json.dump(scenario_cluster, open('test_case_generation/results/scenarios_cluster_goal.json', 'w'), ensure_ascii=False, indent=4)
    scenario_cluster_revised = {}
    # for cluster_key, scenario_cluster in tqdm(scenario_cluster.items()):
    #     # ele_info = retrieve_element(model, str(scenario_cluster))
    #     # print(scenario_cluster)
    #     # print(ele_info)
    #     ele_info = ""
    #     revised_scenario = model.generate(get_test_scenario_review_prompt(test_scenario=str(scenario_cluster), elements=ele_info))
    #     print(revised_scenario['content'])
    #     scenario_cluster_revised[cluster_key] = prase_tag_answer(revised_scenario['content'], 'test_scenario')
    # json.dump(scenario_cluster_revised, open('test_case_generation/results/scenarios_cluster_revised.json', 'w'), ensure_ascii=False)
    return scenario_cluster_revised


if __name__ == "__main__":
    model = QwenModel()
    test_goals = json.load(open('test_case_generation/result_qwen_copilot_function/goals.json', 'r'))
    test_scenarios = generate_test_scenario(model, test_goals, dump=True)
    num_goals = len(test_goals)
    
    # scenario_json = json.load(open('test_case_generation/results/scenarios.json', 'r'))
    # test_scenarios = []
    # num_goals = 0
    # for depen in scenario_json.values():
    #     for goal in depen:
    #         num_goals += 1
    #         scenario_list = goal['test_scenario']
    #         test_scenarios.extend(scenario_list)
    # # num_goals = len(scenario_json)
    
    # embed_model = BGELargeZH()
    # embed_model2 = BGERerenkerLarge()
    # cluster_result = remove_redundance(model=model, embed_model=embed_model, test_scenarios=test_scenarios, n_clusters=num_goals)
    
    # json.dump(scenario_cluster, open('test_case_generation/results/scenarios_cluster_goal.json', 'w'), ensure_ascii=False)
    # generate_goal_review(model, test_goals)
