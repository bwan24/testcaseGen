import json
from prompts.dependency_prompt import input_depen_prompt, html_prompt
from utils.utils import prase_tag_answer
from model import QwenModel
from prompts.ui_prompt import complain_list_ui, header_data_ui, basic_information_ui, qwen_vl, copilot_qwen_vl, qwen_vl_function, copilot_function


def generate_dependency(model, dump: bool = True):
    input_prompt = input_depen_prompt.format(ui=copilot_function)
    dependency = model.generate(input_prompt)
    dependency_list = prase_tag_answer(dependency, 'dependency')
    if dump:
        with open('test_case_generation/result_qwen_copilot_function/dependencies.json', 'w') as f:
            json.dump({'dependency': dependency_list}, f, ensure_ascii=False, indent=4)

    return dependency_list


if __name__ == "__main__":
    model = QwenModel()
    generate_dependency(model, dump=True)
