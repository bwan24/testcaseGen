from utils.qwen_api import QwenApiModel
from sessions import test_depenency, test_goal, test_scenario, test_step


model = QwenApiModel()
dependency_list = test_depenency.generate_dependency(model, dump=False)
print(dependency_list)
goal_dict = test_goal.generate_test_goals(model, dependency_list, dump=False)
print(goal_dict)
scenario_dict = test_scenario.generate_test_scenario(model, goal_dict)
print(scenario_dict)
step_dict = test_step.generate_test_step(model, scenario_dict)
print(step_dict)
