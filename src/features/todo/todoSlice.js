import { createSlice } from '@reduxjs/toolkit'
const initialState = {
    value: [],
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        add: (state, action) => {
            state.value.push(action.payload)
            // console.log(action.payload);


        },
        remove: (state, action) => {
            state.value.splice(action.payload, 1)
            // console.log(action.payload);
        },
        edit: (state, action) => {
            let { editIndex, inpVal } = action.payload
            state.value[editIndex]=inpVal
            console.log(action.payload);
        },

    },

})

export const { add, remove, edit } = todoSlice.actions

export default todoSlice.reducer