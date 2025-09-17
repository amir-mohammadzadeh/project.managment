import json

n=3
l = []



for i in range(n):
    item = {
        "noteId": 14+i,
        "projectID": 3,
        "text": f"{i+1}) Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum iste dignissimos debitis qui vitae explicabo, sequi aperiam hic unde incidunt.",
        "createTime": "1404/06/06",
        "isDone": False
    }

    l.append(item)

print(l)





item = {
    "projectId": i+1,
    "projectname": f"Project ({i+1})",
    "company": f"company shomare {i+1}",
    "startDate": "1404/02/01",
    "dayLeft": "30",
    "discription": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, molestias.",
    "statusId": 1
}