import sys
from prompts.test_prompt import rewrite_prompt
from model import QwenModel


def get_rewrite_prompt(ui):
    input_prompt = rewrite_prompt.format(ui=ui)
    return input_prompt


def rewrite(model, ui):
    input_prompt = get_rewrite_prompt(ui)
    resp = model.generate(input_prompt)
    return resp['content']


if __name__ == "__main__":
    model = QwenModel()
    ui = '''
用例概述
•	业务描述：此页面用于管理供应商投诉，包括搜索和查看投诉记录。
•	需求描述：该页面旨在提供一个界面，用户可以输入投诉编号、供应商名称或状态来搜索投诉记录，并查看已有的投诉记录及其状态。
•	前置条件：用户已经登录系统并具有访问供应商投诉管理模块的权限。
•	后置条件：用户完成搜索操作后，系统返回符合搜索条件的投诉记录列表。

名称	类型	必填	默认值	规则
Complain No.	Text input	否	空	输入投诉编号，可支持模糊搜索
Supplier	Text input	否	空	输入供应商名称，可支持模糊搜索
Status	Select	否	空	可选项：草稿、供应商解决、BTV确认。Draft、BTV Confirm、Supplier Admin Assignment、Supplier Solving、BTV 8D Approval、Finished、BTV Reject Request Approval、ST Reject Request Approval、Supplier Rejected
Reset	Button	否	空	清除所有输入，并更新列表信息
Search	Button	否	空	搜索指定的投诉记录
New	Button	否	空	创建新的投诉记录
Complain No.	Text display	否	空	显示投诉编号，最新创建的complain排在最上面
Supplier	Text display	否	空	显示供应商名称
Status	Text display	否	空	显示状态
Action	Text display	否	空	显示操作
Open	Button	否	空	打开指定的投诉记录
'''
    resp = rewrite(model, ui)
    print(resp)
