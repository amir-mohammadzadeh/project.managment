
import { createSlice } from '@reduxjs/toolkit'
import type { Theme } from '../../global/interfaces';
import THEME from "../../assets/Theme.json";

const initialState = THEME as Theme[];

export const themeSlice = createSlice({
    name: 'notes',
    initialState: initialState,
    reducers: {
        setThemeList: (state, actions) => {
            return actions.payload
        },
        setThemeItem: (state, action) => {
            return [...state, action.payload]
        }


    },
})

export const { setThemeList, setThemeItem } = themeSlice.actions;

export default themeSlice.reducer
