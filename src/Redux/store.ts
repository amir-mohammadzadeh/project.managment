import { configureStore } from "@reduxjs/toolkit";
import userSlice from './SettingReducer/settingSlice'
import themeSlice from "./ThemeRedux/themeSlice";
import todoSlice from "./TodoRedux/TodoSlice";
import projectSlice from "./ProjectsReducer/ProjectsSlice";
import  ProjectsStatus  from "./ProjectsStatusReducer/ProjectsStatusSlice";

const store = configureStore({
    reducer: {
        _men: userSlice,
        _theme: themeSlice,
        _notes: todoSlice,
        _projects: projectSlice,
        _projectStatus: ProjectsStatus,
    }
})

export default store

// Get the type of our store variable
export type AppStore = typeof store
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = AppStore['dispatch']