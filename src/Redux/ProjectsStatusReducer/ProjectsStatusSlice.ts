import { createSlice } from '@reduxjs/toolkit'
import type { ProjectStatus } from '../../global/interfaces';


const initialState = [] as ProjectStatus[];

export const ProjectsStatus = createSlice({
    name: 'projects',
    initialState: initialState,
    reducers: {
        setStatusList: (state, action) => {
            return [...action.payload]
        },

    },
})

export const { setStatusList } = ProjectsStatus.actions;

export default ProjectsStatus.reducer