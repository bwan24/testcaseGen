# 业务流程提取
business_flow = '''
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
请根据已知的UI设计信息，提取出业务功能点，要求：
1. 业务流程中每个功能点的描述尽量完整和详细。
2. 业务流程每个功能点要求尽可能独立、不重复，将存在触发依赖的应该合并成一个功能点。
3. 不得添加任何假设或者未提供的信息。
</task>

请用标签<funtion></funtion>直接输出每一个业务功能点及其描述，不得添加任何假设或者未提供的信息，不得存在重复和冗余的功能点。
'''

business_flow_opt = '''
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

已知生成的业务功能点：
<business_function>
{function}
</business_function>

任务：
<task>
请按照以下步骤检查和修改业务功能点：
步骤一：检查功能完整性
请仔细阅读UI设计信息，确认是否已经涵盖了所有必要的业务功能。
如果发现缺少任何功能点，请根据UI设计信息添加相应的业务功能描述。

步骤二：检查功能唯一性
请审查已列出的业务功能点，确认他们之间是否存在重复描述。
如果发现有重复的功能点，可以选择合并并重写该功能点及其描述。

步骤三：确保功能与设计匹配
确认每个业务功能点都能在UI设计信息中找到对应的支持元素（如按钮、输入框等）。
如果发现有任何功能点在UI设计中未提供或未提及，请删除该功能点及其描述。
</task>

请给出分析过程并输出按照上述要求修改后的每个业务功能点及其描述，请确保完全按照上述要求完成任务。
'''

business_flow2 = '''
请根据以下UI设计信息，分析并生成对应的功能点描述。确保功能点覆盖所有必要的业务操作，避免功能重复，并确保每个功能点都能在UI设计中找到对应的支持元素。如果UI设计中未提供或未提及某个功能的支持元素，请在输出结果时排除该功能。

UI设计信息：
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

预期输出：
列出所有根据UI设计信息分析得出的功能点及其描述。

完成后，请一次性输出最终的分析结果和功能点描述列表。
'''

business_flow_opt2 = '''
请根据以下提供的UI设计信息和已生成的业务功能点，进行审查并给出修改指令。请按照以下步骤执行：

步骤一：检查功能完整性
请仔细阅读UI设计信息，确认已生成的业务功能点是否已经涵盖了所有必要的业务操作。如果发现缺少任何功能点，请根据UI设计信息添加相应的业务功能描述。

步骤二：检查功能唯一性
请审查已列出的业务功能点，确认是否存在重复的功能描述。如果发现有重复的功能点，请选择一个准确的描述并删除重复的描述。

步骤三：确保功能与设计匹配
确认每个业务功能点都能在UI设计信息中找到对应的支持元素（如按钮、输入框等）。如果发现有任何功能点在UI设计中未提供或未提及，请删除该功能点及其描述。

提供的UI设计信息：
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

已生成的业务功能点：
['功能点描述列表：\n\n1. 查询条件输入：用户可以输入投诉编号或供应商名称进行模糊查询。这两个查询条件都支持空值输入，且投诉编号是必填项，供应商名称则在用户是供应商查看列表时会被隐藏。\n2. 状态筛选：用户可以通过下拉列表选择投诉的状态进行筛选。状态选项包括Draft、BTV Confirm、Supplier Admin Assignment、Supplier Solving、BTV 8D Approval、Finished、BTV Reject Request Approval、ST Reject Request Approval、Supplier Rejected。状态筛选是非必填项，默认为空。\n3. 列表展示：列表区会展示Complain List，包括投诉编号、供应商名称、状态和操作按钮。投诉编号按创建时间倒序排序，最新创建的投诉排在最上面。供应商名称显示的是供应商的[Company Name（Chinese）]。状态会显示投诉的状态。每行投诉都有一个"Open"按钮，点击后可以打开投诉详情页面。\n4. 搜索功能：点击"Search"按钮，根据查询区已设置的过滤条件，更新列表数据。\n5. 重置过滤条件：点击"Reset"按钮，初始化过滤条件，并更新列区信息。\n6. 新建投诉：点击"New"按钮，新建一个投诉，打开详情页面。\n\n以上就是根据UI设计信息分析得出的所有功能点及其描述。']

预期输出：
请输出修改指令，如果无需修改，请输出“无”。
'''

'''
任务：
<task>
请你检查并修改上述的业务流程，要求：
1. 业务流程每个功能点要求尽可能独立、不重复。
2. 删除UI设计中没有涉及的业务功能点或者信息。
3. 业务流程不得超过UI设计中的提供的信息。
</task>

请用标签<funtion></funtion>直接输出修改后的每一个业务功能点及其描述，不得添加任何假设或者未提供的信息。

'''

# 测试目标生成
test_goal_generate = '''
UI元素之间的存在的依赖关系为：
<dependency>
{dependency}
</dependency>

相关元素的描述为：
<element>
{elements}
</element>

任务：
<task>
你是一个软件测试专家，请根据已知的相关元素的描述信息针对给定的UI元素依赖关系生成完善的测试目标，要求：
1. 测试目标只针对给定的依赖关系。
2. 测试目标不得超过依赖关系给定的相关元素范围。
3. 不得添加任何假设或者未提供的信息。
</task>

每个测试目标的输出结构为：
<test_goal>
"目标名称"："简洁而能描述内容的名称。"
"目标范围"："描述测试目标所涉及的UI元素。"
"目标内容"："输出对测试目标的内容进行详细的文字描述。"
"预期输出"："描述在达到目标后期望从系统中获得的结果或响应。"
</test_goal>

请用标签<test_goal></test_goal>直接输出每一个测试目标，测试目标范围不得超过依赖关系给定的相关元素范围，不得添加任何假设或者未提供的信息。
'''

test_goal_generate_will_all = '''
UI设计信息：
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

UI元素之间的存在的依赖关系为：
<dependency>
{dependency}
</dependency>

任务：
<task>
你是一个软件测试专家，请根据已知的相关元素的描述信息针对给定的UI元素依赖关系生成完善的测试目标，要求：
1. 测试目标只针对给定的依赖关系。
2. 测试目标不得超过依赖关系给定的相关元素范围。
3. 不得添加任何假设或者未提供的信息。
</task>

每个测试目标的输出结构为：
<test_goal>
"目标名称"："简洁而能描述内容的名称。"
"目标范围"："描述测试目标所涉及的UI元素。"
"目标内容"："输出对测试目标的内容进行详细的文字描述。"
"预期输出"："描述在达到目标后期望从系统中获得的结果或响应。"
</test_goal>

请用标签<test_goal></test_goal>直接输出每一个测试目标，测试目标范围不得超过依赖关系给定的相关元素范围，不得添加任何假设或者未提供的信息。
'''

test_goal_generate_from_function = '''
已知业务功能：
<business_function>
{function}
</business_function>

功能相关元素的描述为：
<element>
{elements}
</element>

任务：
<task>
你是一个软件测试专家，请根据已知的相关元素的描述信息针对业务功能生成完善的测试目标，要求：
1. 测试目标只针对给定的业务功能范围。
2. 测试目标不得超过业务功能范围给定的相关元素范围。
3. 不得添加任何假设或者未提供的信息。
</task>

每个测试目标的输出结构为：
<test_goal>
"目标名称"："简洁而能描述内容的名称。"
"目标范围"："描述测试目标所涉及的UI元素。"
"目标内容"："输出对测试目标的内容进行详细的文字描述。"
"预期输出"："描述在达到目标后期望从系统中获得的结果或响应。"
</test_goal>

请用标签<test_goal></test_goal>直接输出每一个测试目标，测试目标范围不得超过依赖关系给定的相关元素范围，不得添加任何假设或者未提供的信息。
'''


test_goal_review = '''
已知UI中存在元素依赖关系及说明为：
<dependency>
{dependency}
</dependency>

根据该依赖关系，生成了以下测试目标：
<test_goal>
{test_goals}
</test_goal>

任务：
<task>
请你检查上述的测试目标并根据以下要求给出修改意见，要求：
1. 测试目标每个功能点要求尽可能独立、不重复。
2. 生成的测试目标不得包含元素依赖关系中未提及的功能。
注意：不得添加任何假设或者未提供的信息。
</task>

如果给定的测试目标无需任何修改，请直接输出 "<GOOD_GOALS>"并给出原因；
如果需要修改，请用标签<instruction></instruction>直接输出修改意见指令并给出原因。
注意：不得添加任何假设或者未提供的信息。
'''


test_goal_redundancy = '''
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
Search: 点击后，根据已设置的过滤条件，更新列表数据。
Reset: 点击后，初始化过滤条件，并更新列表信息。
New: 点击后，新建一个投诉，打开详情页面。
这个界面主要用于用户查看和管理投诉，用户可以按照不同的条件查询和筛选投诉，查看投诉的详细信息，新建投诉，以及对投诉进行操作。
</ui>

已知测试目标：
<test_goal>
{test_goals}
</test_goal>

任务：
<task>
请对给定的两个测试目标进行重复度评分，分数为0-5，其中0表示不重复，5表示非常重复。需要包含以下三个方面：
1. 相似性: 两个测试目标之间是否存在相似的测试点。
2. 业务流程：两个测试目标之间是否存在相似的业务流程。
3. 功能点：两个测试目标之间是否存在相似的业务功能点。
</task>

请用标签<redundancy></redundancy>直接输出重复度评分。
'''

test_goal_function = '''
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
Search: 点击后，根据已设置的过滤条件，更新列表数据。
Reset: 点击后，初始化过滤条件，并更新列表信息。
New: 点击后，新建一个投诉，打开详情页面。
这个界面主要用于用户查看和管理投诉，用户可以按照不同的条件查询和筛选投诉，查看投诉的详细信息，新建投诉，以及对投诉进行操作。
</ui>

已知测试目标：
<test_goal>
{test_goal}
</test_goal>

任务：
<task>
请对给定的测试目标进行粒度评分，分数为0-5，其中0表示测试目标粒度足够细，完全不需要进行细分；5表示粒度非常粗，需要进行切分。需要包含以下方面：
1. 可测性： 每个测试目标应该是可测量的，能够通过具体的测试用例或测试场景来验证。切分粒度过大可能导致测试目标难以测试和验证，而切分粒度过小可能会增加管理和执行测试的复杂性。
2. 独立性： 每个测试目标应该是相互独立的，一个测试目标的执行不应该依赖于其他测试目标的结果。这有助于提高测试的灵活性和并行性。
</task>

请用标签<redundancy></redundancy>直接输出粒度粗细评分。
'''


test_goal_aggregate = '''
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
Search: 点击后，根据已设置的过滤条件，更新列表数据。
Reset: 点击后，初始化过滤条件，并更新列表信息。
New: 点击后，新建一个投诉，打开详情页面。
这个界面主要用于用户查看和管理投诉，用户可以按照不同的条件查询和筛选投诉，查看投诉的详细信息，新建投诉，以及对投诉进行操作。
</ui>

已知业务功能点：
<business_function>
{business_functions}
</business_function>

已知测试目标：
<test_goal>
{test_goals}
</test_goal>

任务：
<task>
请对给定的两个测试目标进行合并。
</task>
'''


test_goal_split = '''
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
Search: 点击后，根据已设置的过滤条件，更新列表数据。
Reset: 点击后，初始化过滤条件，并更新列表信息。
New: 点击后，新建一个投诉，打开详情页面。
这个界面主要用于用户查看和管理投诉，用户可以按照不同的条件查询和筛选投诉，查看投诉的详细信息，新建投诉，以及对投诉进行操作。
</ui>

已知业务功能点：
<business_function>
{business_functions}
</business_function>

已知测试目标：
<test_goal>
{test_goal}
</test_goal>

任务：
<task>
请对给定的两个测试目标进行切分，要求切分之后的每个测试目标刚好针对一个业务功能点，且互相之间不冗余重复。
</task>
'''
