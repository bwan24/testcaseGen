
input_depen_prompt = '''
已知的UI设计信息：
<ui>
{ui}
</ui>

已知UI元素之间存在一种依赖关系，即元素1的动作执行依赖于元素2的状态、输入、动作等，此时<元素1> <depends> <元素2>

任务：
<task>
请根据已知的UI设计信息，提取ui元素之间的所有依赖关系。
每一组依赖关系的输出需要包含：[<元素1.元素类型>] <depends> [<元素2.元素类型>, <元素3.元素类型>, ...] [依赖关系的详细说明]
输出格式：请用<dependency></dependency>标签直接输出每一组完整的依赖关系。
</task>

请严格遵守以上的输出格式，直接输出该UI界面元素的所有依赖关系。
'''


html_prompt = '''
已知的UI设计信息：
<ui>
查询条件区：
Complain No.: 用户可以输入投诉编号进行模糊查询，非必填项，默认为空。
Supplier: 用户可以输入供应商名称进行模糊查询，非必填项，默认为空。如果用户是供应商查看列表，这个查询条件将被隐藏。
Status: 用户可以通过下拉列表选择投诉的状态进行筛选，非必填项，默认为空。状态选项包括Draft、BTV Confirm、Supplier Admin Assignment、Supplier Solving、BTV 8D Approval、Finished、BTV Reject Request Approval、ST Reject Request Approval、Supplier Rejected。
列表区：Complain List
Complain No.: 显示投诉编号，按创建时间倒序排序，最新创建的投诉排在最上面。
Supplier: 显示投诉的供应商名称，显示的是供应商的[Company Name（Chinese）]。
Status: 显示投诉的状态。
Action: 每一行都有一个"Open"按钮，点击后可以打开投诉详情页面。
按钮区：
Search: 点击后，根据查询区已设置的过滤条件，更新列表数据。
Reset: 点击后，初始化过滤条件，并更新列区信息。
New: 点击后，新建一个投诉，打开详情页面。
这个界面主要用于用户查看和管理投诉，用户可以按照不同的条件查询和筛选投诉，查看投诉的详细信息，新建投诉，以及对投诉进行操作。
</ui>

任务：
<task>
请理解上述UI设计信息，生成相应的html结构代码
</task>

'''
