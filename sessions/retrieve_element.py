import sys
from prompts.retrieve_prompt import retrieve_prompt
from model import QwenModel


def retrieve_element_prompt(ui: str, query: str):
    return retrieve_prompt.format(ui=ui, query=query)


def retrieve_element(model, ui: str, query: str):
    retrieve_info  = model.generate(retrieve_element_prompt(ui=ui, query=query))
    return retrieve_info


if __name__ == "__main__":
    model = QwenModel()
    info= retrieve_element(model, ['send', 'search'])
    print(info)
