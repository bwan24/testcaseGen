import sys
import json
from model import BGELargeZH, EmbeddingOperation


scenario_json = json.load(open('../test_case_generation/results/scenarios_reversed_1_0.12.json', 'r'))
test_scenarios = scenario_json['scenario_reversed']
# num_goals = 0
# for depen in scenario_json.values():
#     for goal in depen:
#         num_goals += 1
#         scenario_list = goal['test_scenario']
#         test_scenarios.extend(scenario_list)

embed_model = BGELargeZH()
embed_operation = EmbeddingOperation()
embeds = embed_model.encode_batch(test_scenarios)
cluster_result = embed_operation.clustering(embeds, 15)
scenario_cluster = {}
for idx, cluster in enumerate(cluster_result[1]):
    cluster_key = str(cluster)
    if cluster_key not in scenario_cluster:
        scenario_cluster[cluster_key] = [test_scenarios[idx]]
    else:
        scenario_cluster[cluster_key].append(test_scenarios[idx])
json.dump(scenario_cluster, open('../test_case_generation/results/scenarios_reversed_1_0.12_cluster.json', 'w'), indent=4, ensure_ascii=False)
