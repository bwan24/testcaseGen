import sys
import json
from model import QwenModel


reverse_test_goal_prompt = '''
已知以下测试场景：
<test_scenario>
{test_scenario}
</test_scenario>

任务：
<task>
请将上述测试场景，合并成一个测试目标，并按照测试目标格式输出。
</task>

每个测试目标的输出结构为：
<test_goal>
"目标名称"："简洁而能描述内容的名称。"
"目标内容"："输出对测试目标的内容进行详细的文字描述。"
"预期输出"："描述在达到目标后期望从系统中获得的结果或响应。"
</test_goal>
'''

scenario_json = json.load(open('test_case_generation/results/scenarios_cluster_goal.json', 'r'))
model = QwenModel()

for cluster_scenario in scenario_json.values():
    input_prompt = reverse_test_goal_prompt.format(test_scenario=str(cluster_scenario))
    reverse_test_goal = model.generate(input_prompt)
    print(reverse_test_goal['content'])
