import json
from utils.qwen_api import QwenApiModel
from sessions import test_depenency, test_goal, test_scenario, test_step


def json_dump(obj, path):
    with open(path, 'w') as f:
        json.dump(obj, f, indent=4, ensure_ascii=False)

model = QwenApiModel()
dependency_list = test_depenency.generate_dependency(model, dump=False)
print(dependency_list)
goal_dict = test_goal.generate_test_goals(model, dependency_list, dump=False)
json_dump(goal_dict, './results/goal.json')
scenario_dict = test_scenario.generate_test_scenario(model, goal_dict)
json_dump(scenario_dict, './results/scenarios.json')
step_dict = test_step.generate_test_step(model, scenario_dict)
json_dump(step_dict, './results/steps.json')
