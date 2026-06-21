import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos : [{id:1, text: 'hello world'}]
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers : {
        addToDo : (state, action) => {
                 const todo = {
                    id : nanoid(),
                    text : action.payload
                 }
                 state.todos.push(todo);
        },
        removeToDo : (state, action) => {
            state.todos = state.todos.filter((todo) => {
                console.log(todo.id)
                console.log(action.payload)
               return todo.id !== action.payload;
            })
        },
        updateToDo : (state, action) => {
            state.todos = state.todos.map((todo) => {
                if(todo.id === action.payload.id) {
                    todo.text = action.payload.text;
                    return todo;
                } else {
                    return todo;
                }
            })
        }
    }
})

export const {addToDo, removeToDo, updateToDo} = todoSlice.actions;
export default todoSlice.reducer;