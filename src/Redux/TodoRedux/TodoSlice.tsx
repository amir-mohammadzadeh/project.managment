
import { createSlice } from '@reduxjs/toolkit'
import type { Notes } from '../../global/interfaces';


const initialState = [] as Notes[];

export const todoSlice = createSlice({
    name: 'notes',
    initialState: initialState,
    reducers: {
        setTodoList: (state, actions) => {
            return actions.payload
        },
        addNewNote: (state, action) => {
            return [...state, action.payload]
        },
        deleteNote: (state, action) => {
            return state.filter(i => i.noteId != action.payload)
        },
        setTodoPin: (state, action) => {
            return state.map(i =>
                i.noteId == action.payload.id ? ({ ...i, isPinned: action.payload.value }) : i
            )
        },
        setTodoDone: (state, action) => {
            return state.map(i =>
                i.noteId == action.payload.id ? ({ ...i, isDone: action.payload.value }) : i
            )
        }

    },
})

export const { setTodoList, setTodoPin, setTodoDone, deleteNote } = todoSlice.actions;

export default todoSlice.reducer
