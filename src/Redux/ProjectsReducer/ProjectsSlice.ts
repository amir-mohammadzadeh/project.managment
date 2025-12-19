import { createSlice } from '@reduxjs/toolkit'
import type { Project, ProjectData } from '../../global/interfaces';
import { DateObject } from 'react-multi-date-picker';
import useDateConvert from '../../Hook/useDateConvert';

const DELETE_STATUS_ID = 4;
const DEFAULT_FORMAt = "YYYY/MM/DD - MMM";
const initialState = [] as Project[];

export const projectSlice = createSlice({
    name: 'Projects',
    initialState: initialState,
    reducers: {
        setProjects: (state, action) => {
            return sortingData(action.payload)
        },
        setNewProject: (state, action) => {
            const _newP = {
                ...action.payload,
                startDate: startDateGenerator(action.payload),
                endDate: endDateGenerator(action.payload),
                isDone: 0,
                unfinished: 0,
            } as Project;
            const _new = sortingData([...state, _newP])
            return _new;
        },
        editProject: (state, action) => {
            //const curentP = state.find(i=>)
            const _p = {
                ...action.payload,
                startDate: startDateGenerator(action.payload),
                endDate: endDateGenerator(action.payload)
            } as Project;

            const _new = state.map(i =>
                i.projectId == _p.projectId ? ({ ...i, ..._p }) : i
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
        },
        startProject: (state, action) => {
            const today = new DateObject().setFormat(DEFAULT_FORMAt).toString()
            let _new = state.map(i =>
                i.projectId == action.payload ? { ...i, statusId: 1, startDate: today } : i
            )
            return sortingData(_new);
        }

    },
})

export const {
    setProjects,
    setNewProject,
    editProject,
    deleteProject,
    filterProjectsByStatus,
    searchProject,
    deleteListOfProjects,
    startProject
} = projectSlice.actions;

export default projectSlice.reducer

const sortingData = (data: Project[]) => {
    const [_deleted, _else] = [
        data.filter((i: Project) => i.statusId == DELETE_STATUS_ID),
        data.filter((i: Project) => i.statusId != DELETE_STATUS_ID),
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


const startDateGenerator = (payload: ProjectData) => {
    const convert = useDateConvert()
    return payload.calenderMode == "persian" ?
        convert.toPersian(payload.startDate!).toString() : payload.startDate;
}

const endDateGenerator = (payload: ProjectData) => {
    const convert = useDateConvert()
    return payload.calenderMode == "persian" ?
        convert.toPersian(payload.endDate!).toString() : payload.endDate;
}