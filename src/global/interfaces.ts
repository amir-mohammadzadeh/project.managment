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