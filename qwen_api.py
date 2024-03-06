# For prerequisites running the following sample, visit https://help.aliyun.com/document_detail/611472.html
from http import HTTPStatus
import dashscope


class QwenApiModel:
    def __init__(self) -> None:
        self.API_KEY = "xCtVJQX0WmdgZIEmMFSeafOJZS1kPLvMA4AE8C9BF60711EDB76C66F2B5AFC44C"
        dashscope.api_key = self.API_KEY

    def generate(self):
        response = dashscope.Generation.call(
            model=dashscope.Generation.Models.qwen_turbo,
            prompt='如何做炒西红柿鸡蛋？'
        )
        # The response status_code is HTTPStatus.OK indicate success,
        # otherwise indicate request is failed, you can get error code
        # and message from code and message.
        if response.status_code == HTTPStatus.OK:
            # print(response.output)  # The output text
            # print(response.usage)  # The usage information
            return response.output.text
        else:
            # print(response.code)  # The error code.
            # print(response.message)  # The error message.
            return response.message


if __name__ == '__main__':
    model = QwenApiModel()
    print(model.generate())
