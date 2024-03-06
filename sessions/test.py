import sys
import json
import numpy as np
import matplotlib.pyplot as plt
from model import BGELargeZH
from sklearn.metrics.pairwise import cosine_similarity, cosine_distances
from sklearn.manifold import TSNE

embed_model = BGELargeZH()
# embed1 = embed_model.encode(
#     "'场景名称': '输入、清空、多条件和综合查询供应商名称、投诉编号和投诉状态','scene_range': '查询条件区中的Supplier, Complain No., Status, Complain List.Table','scene_description': '''用户在查询条件区的Supplier输入框中输入单个或多个供应商名称（可以是完整的供应商名称或部分供应商名称，多个名称之间用空格分隔），在Complain No.输入框中输入投诉编号（可以为空或输入一个或多个有效的投诉编号，多个编号之间用分号隔开），并可以选择性地选择投诉状态。点击'搜索'按钮，查看Complain List.Table是否显示与输入供应商名称、投诉编号和投诉状态匹配的投诉信息，并按照创建时间倒序排序。如果输入的是单个或多个完整的供应商名称和投诉编号，且选择了投诉状态，则Complain List.Table只显示与输入供应商名称、投诉编号和投诉状态完全匹配的投诉信息；如果输入的是单个或多个部分供应商名称和投诉编号，且选择了投诉状态，则Complain List.Table显示与输入供应商名称、投诉编号和投诉状态部分匹配的所有投诉信息。所有匹配的投诉信息都应按照创建时间倒序排序，最新创建的投诉排在最上面。之后用户再次清空输入框，点击'搜索'按钮，查看Complain List.Table是否按照创建时间倒序排序展示所有投诉信息。当用户首次点击查询按钮时，Complain List.Table显示所有的投诉信息，并按创建时间倒序排序；当用户选择一种投诉状态并点击查询按钮时，Complain List.Table应显示对应状态的投诉信息，并按创建时间倒序排序；当用户改变投诉状态选择并再次点击查询按钮时，Complain List.Table应根据新的选择显示对应的投诉信息，并仍按创建时间倒序排序。在任何情况下，列表都应显示符合所有输入条件和筛选条件的投诉记录。''','expected_result': '''如果输入的是单个或多个完整的供应商名称和投诉编号，且选择了投诉状态，则Complain List.Table只显示与输入供应商名称、投诉编号和投诉状态完全匹配的投诉信息；如果输入的是单个或多个部分供应商名称和投诉编号，且选择了投诉状态，则Complain List.Table显示与输入供应商名称、投诉编号和投诉状态部分匹配的所有投诉信息。所有匹配的投诉信息都应按照创建时间倒序排序，最新创建的投诉排在最上面。当用户清空输入框并点击'搜索'按钮后，Complain List.Table应显示所有投诉信息，并按照创建时间倒序排序，最新创建的投诉排在最上面。在任何情况下，列表都应显示符合所有输入条件和筛选条件的投诉记录。'''",
#     )
# embed2 = embed_model.encode(
#     "'场景名称': '复合及单一查询条件-投诉编号、状态和其他条件','scene_range': 'Search.Button','scene_description': '用户可以选择设置单一或多个查询条件，包括但不限于投诉编号和状态，点击搜索按钮，验证系统能否正确地根据所选条件查询并显示相应投诉的信息。','expected_result': '点击搜索按钮后，列表数据应只显示符合所选查询条件的投诉信息。'",
#     )
# embed3 = embed_model.encode("'场景名称': '选择多种（包括'Reject Request Approval'）和不同投诉状态并查看相应记录','scene_range': 'Status.DropdownList','scene_description': '用户从下拉列表中分别选择'BTV Reject Request Approval'、'ST Reject Request Approval'、'BTV 8D Approval'和其他不同的投诉状态后，查看页面显示的投诉记录。','expected_result': '页面应根据所选状态，分别显示对应的'Reject Request Approval'、'BTV 8D Approval'和其他不同投诉状态的投诉记录。当仅选择'BTV Reject Request Approval'或'ST Reject Request Approval'时，页面应只显示相应的'Reject Request Approval'状态的投诉记录。'")
# embed4 = embed_model.encode("'场景名称': '选择不同状态并查看投诉记录（包括空状态）','scene_range': 'Status.DropdownList','scene_description': '用户打开页面后，检查下拉列表中的状态是否为空。用户从下拉列表中选择不同的状态（如'Draft'和'Finished'），然后查看页面显示的投诉记录。当用户选择'Finished'状态后，再次切换回空状态，并验证页面显示的投诉记录。在初始页面加载后，不进行任何操作，直接检查下拉列表的内容，并查看页面显示的投诉记录。然后，用户从下拉列表中选择'Finished'状态，查看页面显示的投诉记录。','expected_result': '页面在初始状态下应显示所有状态的投诉记录。下拉列表在初始状态下应显示为空。当用户选择'Finished'状态后，页面应只显示'Finished'状态的投诉记录。当用户选择空状态时，页面应显示所有状态的投诉记录。'")
# embed5 = embed_model.encode("'场景名称': '验证下拉列表中的状态选项及根据不同状态查看相应记录','场景范围': 'Status.DropdownList','场景描述': '用户打开投诉管理页面，查看Status下拉列表，检查其中是否包含了所有的预定义状态选项：Draft、BTV Confirm、Supplier Admin Assignment、Supplier Solving、BTV 8D Approval、Finished、BTV Reject Request Approval、ST Reject Request Approval、Supplier Rejected。然后，用户从下拉列表中依次选择不同的投诉状态（如'BTV Confirm'和'BTV 8D Approval'）时，页面应根据所选的不同投诉状态，分别只显示对应状态的投诉记录。','预期结果': '下拉列表中应显示所有预定义的状态选项，无遗漏，也无其他额外的选项。页面应根据所选的不同投诉状态，分别只显示对应状态的投诉记录。'")

# embeds = [embed1, embed2]
# for i in range(len(embeds)):
#     for j in range(i+1, len(embeds)):
#         similarity = cosine_distances([embeds[i]], [embeds[j]])
#         print(i, j, similarity)

scenario_json = json.load(open("test_case_generation/results/scenarios.json"))
test_scenario_embed = []
labels = []
for depen in scenario_json.values():
    for idx, goal in enumerate(depen):
        scenario_list = goal['test_scenario']
        for scenaio in scenario_list:
            embed = embed_model.encode(scenaio)
            test_scenario_embed.append(embed)
            labels.append(idx)

tsne = TSNE(n_components=2, random_state=100)
test_scenario_embed = np.array(test_scenario_embed)
data = tsne.fit_transform(test_scenario_embed)

x_min, x_max = np.min(data, 0), np.max(data, 0)
data = (data - x_min) / (x_max - x_min)
fig = plt.figure()
ax = plt.subplot(111)

for i in range(len(data)):
    plt.text(data[i, 0], data[i, 1], str(labels[i]),
                color=plt.cm.Set1(labels[i] / 10.),
                fontdict={'weight': 'bold', 'size': 9})
plt.xticks([])
plt.yticks([])
plt.show()
