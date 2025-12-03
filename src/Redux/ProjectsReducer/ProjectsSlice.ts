import { createSlice } from '@reduxjs/toolkit'
import type { Project } from '../../global/interfaces';

const DELETE_STATUS_ID = 3;

const initialState = [] as Project[];

export const projectSlice = createSlice({
    name: 'Projects',
    initialState: initialState,
    reducers: {
        setProjects: (state, action) => {
            return sortingData(action.payload)
        },
        setNewProject: (state, action) => {
            const idList = state.map(i => i.projectId)
            let _id = idGenerator(idList)
            const _newP = { projectId: _id, ...action.payload, isDone: 0, unfinished: 0, statusId: 4 } as Project;
            const _new = sortingData([...state, _newP])
            console.log('reducer:', _new)
            return _new;
        },
        editProject: (state, action) => {

            let _new = state.map(i =>
                i.projectId == action.payload.id ? ({ ...i, ...action.payload.project }) : i
            )

            return sortingData(_new);
        },
        deleteProject: (state, action) => {
            let _new = state.map(i =>
                i.projectId == action.payload ? { ...i, statusId: DELETE_STATUS_ID } : i
            )
            return sortingData(_new)
        },
        deleteListOfProjects: (state, action) => {
            let _new = state.map(i =>
                action.payload.includes(i.projectId) ? { ...i, statusId: DELETE_STATUS_ID } : i
            )
            return sortingData(_new)
        },
        filterProjectsByStatus: (state, action) => {
            let _new = state.filter(i => i.statusId == action.payload)
            return sortingData(_new);
        },
        searchProject: (state, action) => {
            let _new = state.filter(i => i.title.includes(action.payload))
            return sortingData(_new);
        }

    },
})

export const { setProjects, setNewProject, editProject, deleteProject, filterProjectsByStatus, searchProject, deleteListOfProjects } = projectSlice.actions;

export default projectSlice.reducer

const sortingData = (data: Project[]) => {
    const [_deleted, _else] = [
        data.filter((i: Project) => i.statusId == 3),
        data.filter((i: Project) => i.statusId != 3),
    ]
    return [..._else, ..._deleted];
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