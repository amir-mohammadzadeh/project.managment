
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
            return [...state, action.payload]
        }


    },
})

export const { setTodoList } = todoSlice.actions;

export default todoSlice.reducer
