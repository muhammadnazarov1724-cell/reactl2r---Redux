import { createSlice } from "@reduxjs/toolkit";

interface User {
    id: number,
    name: string,
    age: number,
    img: string,
    status: boolean
}

interface dataState {
    data: User[]
}

let initialState: dataState = {
    data: [
        {
            id: 1,
            name: 'Abdullo',
            age: 17,
            img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb92CjXX6GH78BZ6Jb_zTzbTQtskWYzHXa3pvkzawzSg&s=10',
            status: true
        },
        {
            id: 2,
            name: 'Umar',
            age: 16,
            img: 'https://zooatlanta.org/wp-content/uploads/lion_ZA_2T0A7600.jpg',
            status: false
        }, 
    ]
}

const dataSlice = createSlice({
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
            state.data = state.data.map((el) => el.id == payload.id ? {...el, ...payload} : el)
        }
    }
})

export let {deleteUser, addUser, editUser} = dataSlice.actions

export default dataSlice.reducer