

def prase_tag_answer(resp: str, tag: str):
    start_pos = resp.find(f"<{tag}>")
    end_pos = resp.rfind(f"</{tag}>") + len(f"</{tag}>")
    resp = resp[start_pos:end_pos]
    resp_list = resp.split("<{tag}>".format(tag=tag))
    resp_list = [i.replace("</{tag}>".format(tag=tag), "").strip() for i in resp_list]
    resp_list = [i for i in resp_list if i != ""]
    return resp_list
