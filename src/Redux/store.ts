import { configureStore } from "@reduxjs/toolkit";
import userSlice from './SettingReducer/settingSlice'

const store = configureStore({
    reducer: {
        _men: userSlice
    }
})

export default store