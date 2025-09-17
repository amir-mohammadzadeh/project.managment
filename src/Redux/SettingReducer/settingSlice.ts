
import { createSlice } from '@reduxjs/toolkit'

const initialState = false

export const userSlice = createSlice({
  name: 'userInfo',
  initialState: initialState,
  reducers: {
    setMenuactive:(state)=>{
      return true
    },
    setMenuDisable:(state)=>{
      return false
    },
    /*
    setUserLogin: (state, action) => {
      console.log(action.payload)
      return {
        ...state,
        isLogin: action.payload.value,
      }
    },
    setUserInfo: (state, action) => {
      return {
        ...action.payload
      }
    },
    updateUserInfo: (state, action) => {
      return {
        ...state,
        ...action.payload
      }
    },*/
    
  },
})

export const { setMenuactive, setMenuDisable } = userSlice.actions;

export default userSlice.reducer
