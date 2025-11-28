export interface Theme {
    id: number,
    shadowColor: string,
    lightColor: string,
    darkColor: string
}

export interface Notes {
    noteId: number,
    projectID: number,
    text: string,
    createTime: string,
    isDone: boolean,
    isPinned: boolean,
    themeId?: number
}

export interface Project {
    projectId: number,
    title: string,
    companyName?: string,
    deadline?: string,
    discription?: string,
    startDate?: string,
    endDate?: string,
    calenderMode?: string,
    statusId: number,
    isDone: number,
    unfinished: number
}

export interface ProjectStatus {
    statusId: number,
    title: string,
    key: 1 | 2 | 3,

}