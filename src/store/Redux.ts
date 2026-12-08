import { createSlice } from "@reduxjs/toolkit";

interface User {
    id: number,
    name: string,
    age: number,
    status: boolean
}

interface dataState {
    data: User[]
}

let initialState: dataState = {
    data: [
        {
            name: 'Faridun',
            age: 17,
            status: true,
            id: 1
        },
        {
            name: 'Afromin',
            age: 16,
            status: false,
            id: 2
        },
    ]
}

export let dataSlice = createSlice({
    name: 'data',
    initialState,
    reducers: {
        deleteUser: (state, {payload}) => {
            state.data = state.data.filter((el) => el.id != payload)
        },
        addUser: (state, {payload}) => {
            state.data = [...state.data, payload]
        },
        editUser: (state, {payload}) => {
            state.data = state.data.map((el) => el.id === payload.id ? {...el, ...payload} : el)
        }
    }
})

export let {deleteUser,addUser,editUser} = dataSlice.actions

export default dataSlice.reducer