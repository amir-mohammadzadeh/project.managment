import type { Notes, ProjectData, ProjectStatus, ProjectTodoCount } from "../global/interfaces";
import useDateConvert from "../Hook/useDateConvert";
import JSON_DATA from "./data.json";


export const getProjectList_Request = () => {
    return JSON_DATA.Projects as ProjectData[];
}

export const getProjectStatusList_Request = () => {
    return JSON_DATA.projectStatuse as ProjectStatus[];
}

export const getProjectTodoCount_Request = () => {
    const _Pl = JSON_DATA.Projects as ProjectData[];
    const _nl = JSON_DATA.notes as Notes[];
    let result = [] as ProjectTodoCount[];

    _Pl.forEach((p: ProjectData, index: number) => {
        let n: number = 0, m: number = 0
        _nl.filter(i => i.projectID == p.projectId)
            .forEach((j: Notes) => {
                j.isDone ? n += 1 : m += 1;
            })
        const item = {
            id: index + 1,
            projectId: p.projectId,
            isDone: n,
            unfinished: m
        } as ProjectTodoCount;
        result.push(item)

    })
    return result;
}

export const getProjectById_Request = async (id: number): Promise<ProjectData | null> => {
    const convert = useDateConvert()
    const p_List = JSON_DATA.Projects as ProjectData[];
    let p = p_List.find(i => i.projectId == id)
    if (p != null) {
        if (p.calenderMode == "persian") {
            p = {
                ...p,
                startDate: convert.toPersian(p.startDate!).toString(),
                endDate: convert.toPersian(p.endDate!).toString(),
            }
        }
        return p as ProjectData;
    }
    else return null
}

export const getProjectTodoList_Request = async (pID: number): Promise<Notes[]> => {
    const t_List = JSON_DATA.notes as Notes[];
    return t_List.filter(i => i.projectID == pID);
}

//______ SET Quest ...

export const setNewProject_Request = async (data: FormData): Promise<ProjectData> => {
    const project_id_list = JSON_DATA.Projects.map(i => i.projectId);
    const new_id = idGenerator(project_id_list)
    const getvalue = (key: string) => data.get(key) as string;

    const getStatusId = () => {
        const _psd = getvalue("startDate").split(" - ")[0]
        const _now = new Date()
        const _pd = new Date(_psd)
        const check = (
            _pd.getFullYear() > _now.getFullYear() ||
            _pd.getMonth() > _now.getMonth() ||
            _pd.getDate() > _now.getDate() ||
            getvalue("notStarted") == "on"
        );
        if (check) return 3;
        else return 1;
    }

    let res: ProjectData = {
        projectId: new_id,
        title: getvalue("title"),
        companyName: getvalue("companyName"),
        calenderMode: getvalue("calenderMode"),
        discription: getvalue("discription"),
        deadline: getvalue("deadline"),
        startDate: getvalue("startDate"),
        endDate: getvalue("endDate"),
        statusId: getStatusId()!
    };

    return res; //JSON_DATA.Projects[0] as ProjectData;
}

export const EditProjectById_Request = async (data: FormData, projectId: number): Promise<ProjectData> => {
    const project = JSON_DATA.Projects.find(i => i.projectId == projectId);
    const getvalue = (key: string) => data.get(key) as string;
    const getStatusId = () => {
        const _psd = getvalue("startDate").split(" - ")[0]
        const _now = new Date()
        const _pd = new Date(_psd)
        const check = (
            _pd.getFullYear() > _now.getFullYear() ||
            _pd.getMonth() > _now.getMonth() ||
            _pd.getDate() > _now.getDate() ||
            getvalue("notStarted") == "on"
        );
        if (check) return 3;
        else return 1;
    }
    let res: ProjectData = {
        projectId: project!.projectId,
        title: getvalue("title"),
        companyName: getvalue("companyName"),
        calenderMode: getvalue("calenderMode"),
        discription: getvalue("discription"),
        deadline: getvalue("deadline"),
        startDate: getvalue("startDate"),
        endDate: getvalue("endDate"),
        statusId: getStatusId()!
    };

    return res;
}

export const DeleteProjectById_Request = async (pID: number): Promise<Notes[]> => {
    const t_List = JSON_DATA.notes as Notes[];
    return t_List.filter(i => i.projectID == pID);
}


export const startProjectById_Request = async (pID: number): Promise<Notes[]> => {
    const t_List = JSON_DATA.notes as Notes[];
    return t_List.filter(i => i.projectID == pID);
}



const idGenerator = (idList: number[]) => {
    let _id;
    let exit = false;
    do {
        _id = Math.floor((Math.random() * 100) + 1)
        exit = idList.includes(_id);
    } while (exit);
    return _id;
}
