
import { createSlice } from '@reduxjs/toolkit'
import type { Notes } from '../../global/interfaces';


const initialState = [] as Notes[];

export const todoSlice = createSlice({
    name: 'notes',
    initialState: initialState,
    reducers: {
        setTodoList: (state, actions) => {
            let newData = sortingData(actions.payload?.data)
            newData = newData.map((item, idx) => {
                return {
                    ...item,
                    themeId: actions.payload.themeIdList[idx],
                    projectStatus: actions.payload.psId
                }
            })
            return newData
        },
        deleteNote: (state, action) => {
            const _list = state.filter(i => i.noteId != action.payload);
            return sortingData(_list);
        },
        setTodoPin: (state, action) => {
            const _list = state.map(i =>
                i.noteId == action.payload.id ? ({ ...i, isPinned: action.payload.value }) : i
            )
            return sortingData(_list)
        },
        setTodoDone: (state, action) => {
            const _list = state.map(i =>
                i.noteId == action.payload.id ? ({ ...i, isDone: action.payload.value }) : i
            )
            return sortingData(_list)
        },
        addNewNote: (state, action) => {
            const _list = [...state, action.payload]
            return sortingData(_list)
        },
        editTodoNote: (state, action) => {
            const _list = state.map(i =>
                i.noteId == action.payload.id ? ({ ...i, text: action.payload.value }) : i
            )
            return sortingData(_list)
        },

    },
})

export const { setTodoList, setTodoPin, setTodoDone, deleteNote, addNewNote, editTodoNote } = todoSlice.actions;

export default todoSlice.reducer


const sortingData = (data: Notes[]) => {
    const [pin, todo, done] = [
        data.filter((i: Notes) => i.isPinned && !i.isDone),
        data.filter((i: Notes) => !i.isDone && !i.isPinned),
        data.filter((i: Notes) => i.isDone)
    ]
    const result = [...pin, ...todo, ...done].map(i => {
        return { ...i, isPinned: i.isDone ? false : i.isPinned }
    })
    return result;
}