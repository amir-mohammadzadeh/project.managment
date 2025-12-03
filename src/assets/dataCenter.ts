import type { Notes, ProjectData, ProjectStatus, ProjectTodoCount } from "../global/interfaces";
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


