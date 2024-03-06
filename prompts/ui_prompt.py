
complain_list_ui = '''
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
'''


basic_information_ui = '''
这是一个用于处理投诉的界面。在这个界面上，用户可以看到一些基本的投诉信息。

1. 前置条件：系统用户需要先登录，并且在"Complain List"页面上点击"New"或者打开一个已经存在的投诉才能进入这个界面。
2. 后置条件：当用户在这个界面上对投诉信息进行编辑后，系统会自动更新投诉的数据。

在这个界面中，有一个名为"Basic Information"的表单，其中包含以下字段：

1. Complain No.（投诉编号）：这是由系统自动生成的一个文本字段，它包含了投诉的唯一标识符。这个编号的生成规则是："COM"+"年月日时分秒"+"三位流水号"，用户不能手动修改这个字段。
2. Status（状态）：这也是一个由系统自动生成的文本字段，它表示了投诉当前所处的状态。这个字段可以取的值有："草稿"、"BTV确认"、"供应商管理员分配"、"供应商解决"、"BTV 8D审批"、"完成"、"BTV拒绝请求审批"、"ST拒绝请求审批"和"供应商拒绝8D"等。
3. 8D Start on（8D开始时间）：这是一个非必填的文本字段，它的值是由系统自动获取的，等于"BTV Confirm"的时间。
4. Intermediate Report（中间报告）：这是一个非必填的文本字段，它的值也是由系统自动获取的，等于最后一次提交给BTV审核的时间。
5. Final Report（最终报告）：这是一个非必填的文本字段，它的值也是由系统自动获取的，等于确认D8完成的时间，也就是投诉被标记为"完成"的时间。
'''

header_data_ui = '''
这是关于一个名为“Complain Detail”的UI界面设计的信息。在这个界面上，有多种类型的输入和下拉列表等元素。以下是每个元素的详细说明：

1. Complaint Date：日期选择器，必填项，无默认值。
2. 8D-Title：文本输入框，必填项，无默认值。
3. Warranty Decision：文本输入框，非必填项，无默认值。
4. Complaining Customer：文本输入框，必填项，无默认值。
5. Complaint type/mode：文本输入框，必填项，无默认值。

版本v7.0:

6. Complaint Type：下拉列表，必填项，无默认值。备选项包括：Project Issue、Experience Issue、Quality Issue、Others Issue。
7. Supplier name：下拉列表，必填项，无默认值。所有供应商都可用，并支持根据供应商的"Company Name (Chinese)"字段进行模糊查询。
8. Supplier D-U-N-S® Number：文本输入框，必填项，无默认值。当选择了供应商后会自动填充。
9. Part No.：下拉列表，必填项，无默认值。根据所选供应商过滤备选项，显示与该供应商相关的Part No。允许选择多个Part No。
10. Serial No.：文本输入框，必填项，无默认值。
11. Issuer：文本区域，非必填项，无默认值。
12. Contact Person at ：文本，非必填项，自动获取。根据具体操作BTV Confirm的用户，带出Employee Name。
13. Business Address：文本，非必填项，自动获取。根据具体操作BTV Confirm的用户，带出Office Location(EN)。
14. Email：文本，非必填项，自动获取。根据具体操作BTV Confirm的用户，带出Company Email。
15. Telephone：文本，非必填项，自动获取。根据具体操作BTV Confirm的用户，带出cellphone。

供应商联系人部分：

16. Contact Person at Supplier：文本输入框+下拉列表，非必填项，无默认值。根据Supplier Admin指定的一个Supplier User，此时必填。备选项过滤条件是当前供应商的User用户的Employee Name。
17. Business Address：文本，非必填项，自动获取。根据Supplier Admin指定的具体的Supplier User用户，带出Office Location(EN)。
18. Email：文本，非必填项，自动获取。根据Supplier Admin指定的具体的Supplier User用户，带出Company Email。
19. Telephone：文本，非必填项，自动获取。根据Supplier Admin指定的具体的Supplier User用户，带出cellphone。

这个界面的主要目的是收集投诉详情，包括投诉日期、标题、保修决定、投诉客户、投诉类型/模式等。同时，它还允许用户选择供应商、供应商联系人以及填写相关的产品信息。此外，界面还会自动从数据库中提取某些特定信息，如用户姓名、业务地址、电子邮件和电话号码。
'''

d1_ui = '''
这是一个关于"Complain Detail"的UI界面设计，其中包含一个名为"Tab: D1"的标签。该标签下有以下几个界面元素：

1. Role（角色）：这是一个文本类型的元素，是必填项。其默认值会根据以下规则自动生生成：第一行为"Sponsor"；第二行为"Team Leader"；第三行为"Team Member"；从第四行开始，所有默认值均为"Team Member"。
2. Name（姓名）：这是一个文本输入框，是非必填项，没有默认值。
3. Email（邮箱）：这也是一个文本输入框，是非必填项，没有默认值。
4. Phone（电话）：这同样是一个文本输入框，是非必填项，没有默认值。
5. Function/Department（职能/部门）：这是一个文本输入框，是非必填项，没有默认值。
'''

d2_ui = '''
这段UI界面设计信息描述了一个名为"Complain Detail"的界面，其中包含两个标签页：D2和Supplier Description。每个标签页都包含一些输入元素，用于收集与投诉详细信息相关的数据。

在D2标签页中，有以下输入元素：

1. Date of Detection（检测日期）：这是一个日期选择器，必须填写。
2. Location of Detection（检测位置）：这是一个文本输入框，必须填写。
3. Quantity Complained（投诉数量）：这是一个文本输入框，必须填写。
4. Batch No.（批次号）：这是一个文本输入框，必须填写。
5. Quantity Delivered（交付数量）：这是一个文本输入框，必须填写。
6. Quantity Returned（退货数量）：这是一个文本输入框，必须填写。
7. Date of Part Return (leaving)（零件返回日期（离开））：这是一个日期选择器，必须填写。
8. Problem description（问题描述）：这是一个文本区域，必须填写。
9. Failure effect at （故障影响）：这是一个文本区域，必须填写。
10. Failure effect at OEM (car maker; 0 km)（OEM（汽车制造商；0公里）处的故障影响）：这是一个文本区域，必须填写。
11. Failure effect on final customer (field)（最终客户（现场）的故障影响）：这是一个文本区域，必须填写。

在Supplier Description标签页中，有以下输入元素：

1. What exactly is the problem?（问题到底是什么？）：这是一个文本区域，必须填写。
2. Where exactly is the problem observed? / Geographical, in the process, on the object (from analysis), etc./（问题确切地在哪里观察到？/ 地理位置、过程、对象（从分析来看）等）：这是一个文本区域，必须填写。
3. When exactly did the problem occur?（问题具体何时发生？）：这是一个文本区域，必须填写。
4. How often does the problem occur?（问题多久发生一次？）：这是一个文本区域，必须填写。
5. What is the problem history? / First occurrence, trend, repeat complaint etc./（问题的历史是什么？/首次出现、趋势、重复投诉等）：这是一个文本区域，必须填写。
6. Other Parts potentially affected?（其他可能受影响的部分？）：这是一个下拉列表，必须填写。备选项包括"Yes"和"No"。
7. If yes, please specify（如果是，请指定）：这是一个文本输入框，根据上一个字段的值（是否选择了"Yes"），如果是"Yes"，则此字段必填。
8. Other Plants potentially affected?（其他可能受影响的工厂？）：这是一个下拉列表，必须填写。备选项包括"Yes"和"No"。
9. If yes, please specify（如果是，请指定）：这是一个文本输入框，根据上一个字段的值（是否选择了"Yes"），如果是"Yes"，则此字段必填。
10. Preliminary Risk Assessment（初步风险评估）：这是一个文本输入框，必须填写。
11. End of D2（D2结束）：这是一个文本标签，自动填充为BTV接受D2的时间。
'''

d3_ui = '''
这是一个UI界面的设计信息，包含以下部分：

1. Tab: D3 - Complain Detail
   - 动态表格：Part
     * 字段包括No.（文本，必填，自动编号），Part number（下拉列表，非必填，默认为空，根据已关联的供应商过滤出相关Part No.），Where（文本输入，非必填，默认为空），Action（文本输入，非必填，默认为空），Responsible（文本输入，非必填，默认为空），Introduce on（文本输入，非必填，默认为空），Effective from（文本输入，非必填，默认为空），Control Method（文本输入，非必填，默认为空），Effective-ness [%]（文本输入，非必填，默认为空），Quantity blocked TOTAL（文本输入，非必填，默认为空），Quantity checked TOTAL（文本输入，非必填，默认为空），Quantity NOK parts（文本输入，非必填，默认为空）和Action（按钮，显示Delete按钮）
     * 操作包括Add（点击后在表格下方新增一行）和Delete（点击后删除当前行）
   - 其他业务描述的字段
     * 包括Labelling after complaint / Acc. to specific request applicable to this complaint. How? Which shipments?（文本区域，非必填，默认为空）、Are all affected areas and departments informed? /If yes, please specify. If no, why not?/（文本区域，非必填，默认为空）和Description of Firewall (until verification of actions in D6) /refer to the list of containment actions above/（文本区域，非必填，默认为空）
2. Tab: D3 - Agreement of the customer on process or product-changing containment actions
   - 字段包括Date（文本，非必填，自动编号为=D3 Accepted的时间）和Responsible（文本输入，非必填，默认为空）

此UI界面用于记录投诉详情，并提供了添加和删除动态表格中的Part信息的功能。同时，用户可以填写其他业务描述的字段以及客户对过程或产品更改的同意情况。
'''

d4_ui = '''
这是一个包含多个输入、选择和日期选择器的UI界面设计。这个界面有四个标签页（Tab）：

1. Tab: D4 - Occurrence:
* Technical Root Cause x (TRCx): 文本输入框，非必填，默认为空，无特定规则。
* Responsible verification: 文本输入框，非必填，默认为空，无特定规则。
* Verific. completed on: 日期选择器，非必填，默认为空，无特定规则。
* Managerial Root Cause x (MRCx): 文本输入框，非必填，默认为空，无特定规则。
* Responsible verification: 文本输入框，非必填，默认为空，无特定规则。
* Verific. completed on: 日期选择器，非必填，默认为空，无特定规则。

1. Tab: D4 - Occurrence (第二个重复部分，可能用于多个条目):
* Technical Root Cause x (TRCy): 文本输入框，非必填，默认为空，无特定规则。
* Responsible verification: 文本输入框，非必填，默认为空，无特定规则。
* Verific. completed on: 日期选择器，非必填，默认为空，无特定规则。
* Managerial Root Cause x (MRCy): 文本输入框，非必填，默认为空，无特定规则。
* Responsible verification: 文本输入框，非必填，默认为空，无特定规则。
* Verific. completed on: 日期选择器，非必填，默认为空，无特定规则。

1. Tab: D4 - Causing Process:
* Causing Process: 文本区域，非必填，默认为空，无特定规则。

1. Tab: D4 - In Case of BLD:
* Occurrence: Does the analysis prove that no other root cause can be linked and that the failure rate is coherent with baseline? /YES or NO/: 下拉列表，非必填，默认为空，备选项包括Yes和No。
* If no, Please specify: 文本输入框，非必填，默认为空，根据上一个字段的选择，如果选择了No，则此字段必填。
* Detection: Proof that the test coverage is sufficient. /YES or NO/: 下拉列表，非必填，默认为空，备选项包括Yes和No。
* If no, Please specify: 文本输入框，非必填，默认为空，根据上一个字段的选择，如果选择了No，则此字段必填。
* Responsible Verification: 文本输入框，非必填，默认为空，无特定规则。
* Date: 日期选择器，非必填，默认为空，无特定规则。

1. Tab: D4 - Reproduction of the defect possible?
* Select: 下拉列表，非必填，默认为空，备选项包括Yes和No。
* If yes, Result: 文本输入框，非必填，默认为空，根据上一个字段的选择，如果选择了Yes，则此字段必填。
* If no, Why not: 文本输入框，非必填，默认为空，根据上一个字段的选择，如果选择了No，则此字段必填。
* Responsible: 文本输入框，非必填，默认为空，无特定规则。
* Lasted Approved on: 文本，非必填，自动填充D4最后一次被审核通过的时间。

1. Tab: D4 - Expected effects:
* Risk analysis: 文本区域，非必填，默认为空，无特定规则。
* Production period affected from: 日期选择器，非必填，默认为空，无特定规则。
* Production period affected to: 日期选择器，非必填，默认为空，无特定规则。
* Responsible: 文本输入框，非必填，默认为空，无特定规则。
* Lasted Approved on: 文本，非必填，自动填充D4最后一次被审核通过的时间。
* Expected number of further non-conformities: 文本输入框，非必填，默认为空，无特定规则。

1. Tab: D4 - Concession:
* Concession No.: 文本输入框，非必填，默认为空，无特定规则。
* Attachment: 文件上传，非必填，默认为空，无特定规则。
* Description: 文本输入框，非必填，默认为空，无特定规则。
'''

d5_ui = '''
这是一个UI界面设计的信息，它描述了"Complain Detail"这个标签页（Tab: D5）中包含的各个界面元素。

1. 界面元素包括以下部分：
   - TRCx：这是一个文本输入框，非必填。它的默认值会自动填充，具体值取决于D4中的[Technical Root Cause x (TRCx)]。
   - Estimated effectiveness [%]：这是一个文本输入框，非必填。没有默认值。
   - effective from：这是一个日期选择器，非必填。没有默认值。
   - MRCx：这是一个文本输入框，非必填。它的默认值会自动填充，具体值取决于D4中的[Managerial Root Cause x (MRCx)]。
   - Estimated effectiveness [%]：这是一个文本输入框，非必填。没有默认值。
   - effective from：这是一个日期选择器，非必填。没有默认值。
   - TRCy：这是一个文本输入框，非必填。它的默认值会自动填充，具体值取决于D4中的[Technical Root Cause x (TRCy)]。
   - Estimated effectiveness [%]：这是一个文本输入框，非必填。没有默认值。
   - effective from：这是一个日期选择器，非必填。没有默认值。
   - MRCy：这是一个文本输入框，非必填。它的默认值会自动填充，具体值取决于D4中的[Managerial Root Cause x (MRCy)]。
   - Estimated effectiveness [%]：这是一个文本输入框，非必填。没有默认值。
   - effective from：这是一个日期选择器，非必填。没有默认值。
   - Responsible：这是一个文本输入框，非必填。没有默认值。
   - Lasted Approved on：这是一个文本显示框，必填。它的值将自动填充，并显示D5最后一次被审核通过的时间。
'''

d6_ui = '''
这是一个UI界面设计的信息，主要用于记录投诉详情。该界面包含以下元素：

1. Tab：D6 - 投诉详细信息的标签。
2. Customer agreement on 和 by - 客户同意的内容和时间输入框。
3. TRC x - 根据D4中的[Technical Root Cause x (TRCx)]自动获取的技术性根本原因。
4. Planned introduction on, Effectiveness [%], introduced on, Responsible, effective from - 计划引入时间、效果百分比、实际引入时间、负责人以及生效日期的输入框。
5. MRCx - 根据D4中的[Managerial Root Cause x (MRCx)]自动填充的管理性根本原因。
6. 同样类型的字段如计划引入时间、效果百分比、实际引入时间、负责人以及生效日期的输入框。
7. TRCy - 根据D4中的[Technical Root Cause x (TRCy)]自动填充的技术性根本原因。
8. 同样类型的字段如计划引入时间、效果百分比、实际引入时间、负责人以及生效日期的输入框。
9. MRCy - 根据D4中的[Managerial Root Cause x (MRCy)]自动填充的管理性根本原因。
10. 同样类型的字段如计划引入时间、效果百分比、实际引入时间、负责人以及生效日期的输入框。
11. Responsible - 负责人的输入框。
12. Lasted Approved on - 自动填充的D6最后一次被审核通过的时间。
13. Removal of containment actions - 隔离措施移除情况的文本区域。
14. Responsible - 负责人的输入框。
15. Remove on - 隔离措施移除时间的输入框。

所有的输入框都是非必填项，且默认值为空。
'''

d7_ui = '''
在这个界面上有以下界面元素：

1. Participants（参与者）：这是一个文本输入框，用于填写参与者的姓名。它不是必填项，并且默认为空。
2. Accomplished on（完成日期）：这是一个日期选择器，用户可以从中选择投诉处理完成的日期。它也不是必填项，并且默认为空。
3. Result（结果）：这是一个文本输入框，用户可以在此输入投诉处理的结果。同样，它也不是必填项，默认为空。
4. Plant Manager（厂长）相关信息：
   - Name（姓名）：这是一个文本输入框，用于填写厂长的名字。这不是必填项，并且默认为空。
   - Date（日期）：这是一个日期选择器，用户可以从中选择厂长对投诉处理的时间。这同样不是必填项，并且默认为空。
5. Sponsor（赞助人）相关信息：
   - Name（姓名）：这是一个文本输入框，用于填写赞助人的名字。这不是必填项，并且默认为空。
   - Date（日期）：这是一个日期选择器，用户可以从中选择赞助人对投诉处理的时间。这同样不是必填项，并且默认为空。
6. Team Leader（团队领导）相关信息：
   - Name（姓名）：这是一个文本输入框，用于填写团队领导的名字。这不是必填项，并且默认为空。
   - Date（日期）：这是一个日期选择器，用户可以从中选择团队领导对投诉处理的时间。这同样不是必填项，并且默认为空。

所有的字段都不是必填的，并且在用户没有填写或选择时，它们都将保持空白。
'''

d8_ui = '''
在这个界面上，用户可以查看和输入与投诉相关的信息。这个界面包含以下元素：

1. Participants（参与者）：这是一个文本输入框，用于输入参与投诉处理的相关人员。
2. Accomplished on（完成日期）：这是一个日期选择器，用户可以选择投诉处理完成的具体日期。
3. Result（结果）：这是一个文本输入框，用户可以输入投诉处理的结果。
4. Plant Manager（工厂经理）Name：这是一个文本输入框，用于输入工厂经理的名字。
5. Plant Manager（工厂经理）Date：这是一个日期选择器，用户可以选择工厂经理对投诉进行处理的日期。
6. Sponsor（发起人）Name：这是一个文本输入框，用于输入投诉的发起人的名字。
7. Sponsor（发起人）Date：这是一个日期选择器，用户可以选择投诉发起的日期。
8. Team Leader（团队负责人）Name：这是一个文本输入框，用于输入团队负责人的名字。
9. Team Leader（团队负责人）Date：这是一个日期选择器，用户可以选择团队负责人对投诉进行处理的日期。

以上所有字段都不是必填的，且在未填写时，默认值为空。
'''

qwen_vl = '''
这个UI界面主要用于管理供应商投诉，其中包括搜索和查看投诉记录的功能。用户需要登录系统并拥有访问供应商投诉管理模块的权限才能使用此页面。在搜索投诉记录时，用户可以输入投诉编号、供应商名称或选择投诉状态进行筛选。搜索完成后，系统将返回符合搜索条件的投诉记录列表。

界面元素如下：

1. 投诉编号（Complain No.）：文本输入框，必填项，用户输入投诉编号进行搜索。
2. 供应商（Supplier）：文本输入框，必填项，用户输入供应商名称进行搜索。
3. 状态（Status）：下拉选择框，必填项，可选值包括草稿、供应商解决和BTV确认。
4. 重置（Reset）：按钮，非必填项，点击后清除所有输入。
5. 搜索（Search）：按钮，非必填项，点击后执行搜索操作。
6. 新建（New）：按钮，非必填项，点击后创建新的投诉记录。
7. 投诉编号（Complain No.）：文本显示区域，非必填项，用于展示搜索结果中的投诉编号。
8. 供应商（Supplier）：文本显示区域，非必填项，用于展示搜索结果中的供应商名称。
9. 状态（Status）：文本显示区域，非必填项，用于展示搜索结果中的投诉状态。
10. 操作（Action）：文本显示区域，非必填项，用于展示对投诉记录的操作。
11. 打开（Open）：按钮，非必填项，点击后打开指定的投诉记录。

'''

qwen_vl_function = '''
这是一个用于管理供应商投诉的UI界面设计，包含以下功能：

1. 搜索投诉记录：用户可以通过输入投诉编号、供应商名称或选择状态进行搜索。
2. 查看投诉记录：搜索结果将以列表形式展示，包括投诉编号、供应商名称、状态以及操作选项（如打开投诉记录）。
3. 创建新投诉记录：用户可以选择“新建”按钮以创建新的投诉记录。
4. 清除输入：用户可以使用“重置”按钮清除所有输入，并更新列表信息。

使用此界面的前置条件是用户已登录系统且具有访问供应商投诉管理模块的权限。后置条件是在用户完成搜索操作后，系统将返回符合搜索条件的投诉记录列表。

界面元素如下：

1. 投诉编号（Complain No.）：文本输入框，必填项，用户输入投诉编号进行搜索。
2. 供应商（Supplier）：文本输入框，必填项，用户输入供应商名称进行搜索。
3. 状态（Status）：下拉选择框，必填项，可选值包括草稿、供应商解决和BTV确认。
4. 重置（Reset）：按钮，非必填项，点击后清除所有输入。
5. 搜索（Search）：按钮，非必填项，点击后执行搜索操作。
6. 新建（New）：按钮，非必填项，点击后创建新的投诉记录。
7. 投诉编号（Complain No.）：文本显示区域，非必填项，用于展示搜索结果中的投诉编号。
8. 供应商（Supplier）：文本显示区域，非必填项，用于展示搜索结果中的供应商名称。
9. 状态（Status）：文本显示区域，非必填项，用于展示搜索结果中的投诉状态。
10. 操作（Action）：文本显示区域，非必填项，用于展示对投诉记录的操作。
11. 打开（Open）：按钮，非必填项，点击后打开指定的投诉记录。

'''


copilot_function = '''
这是一个用于管理供应商投诉的UI界面设计，包含以下功能：

1. 搜索投诉记录：用户可以通过输入投诉编号、供应商名称或选择状态进行搜索。
2. 查看投诉记录：搜索结果将以列表形式展示，包括投诉编号、供应商名称、状态以及操作选项（如打开投诉记录）。
3. 创建新投诉记录：用户可以选择“新建”按钮以创建新的投诉记录。
4. 清除输入：用户可以使用“重置”按钮清除所有输入，并更新列表信息。

使用此界面的前置条件是用户已登录系统且具有访问供应商投诉管理模块的权限。后置条件是在用户完成搜索操作后，系统将返回符合搜索条件的投诉记录列表。

界面元素如下：
1. 投诉编号（Complain No.）：文本输入框，非必填项，允许进行模糊搜索；
2. 供应商（Supplier）：文本输入框，非必填项，允许进行模糊搜索；
3. 状态（Status）：下拉选择框，非必填项，可选值包括草稿、供应商解决、BTV确认等；
4. 重置（Reset）：按钮，点击后将清除所有输入并更新列表信息；
5. 搜索（Search）：按钮，点击后将搜索指定的投诉记录；
6. 新建（New）：按钮，点击后将创建新的投诉记录；
7. 投诉编号（Complain No.）：文本展示区，显示投诉编号，最新的投诉记录位于顶部；
8. 供应商（Supplier）：文本展示区，显示供应商名称；
9. 状态（Status）：文本展示区，显示状态；
10. 操作（Action）：文本展示区，显示操作；
11. 打开（Open）：按钮，点击后将打开指定的投诉记录。
'''

copilot_qwen_vl = '''
这个UI界面主要用于管理供应商投诉，其中包括搜索和查看投诉记录的功能。用户需要登录系统并拥有访问供应商投诉管理模块的权限才能使用此页面。在搜索投诉记录时，用户可以输入投诉编号、供应商名称或选择投诉状态进行筛选。搜索完成后，系统将返回符合搜索条件的投诉记录列表。

界面元素如下：
1. 投诉编号（Complain No.）：文本输入框，非必填项，允许进行模糊搜索；
2. 供应商（Supplier）：文本输入框，非必填项，允许进行模糊搜索；
3. 状态（Status）：下拉选择框，非必填项，可选值包括草稿、供应商解决、BTV确认等；
4. 重置（Reset）：按钮，点击后将清除所有输入并更新列表信息；
5. 搜索（Search）：按钮，点击后将搜索指定的投诉记录；
6. 新建（New）：按钮，点击后将创建新的投诉记录；
7. 投诉编号（Complain No.）：文本展示区，显示投诉编号，最新的投诉记录位于顶部；
8. 供应商（Supplier）：文本展示区，显示供应商名称；
9. 状态（Status）：文本展示区，显示状态；
10. 操作（Action）：文本展示区，显示操作；
11. 打开（Open）：按钮，点击后将打开指定的投诉记录。
'''