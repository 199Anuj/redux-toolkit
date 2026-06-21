import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../feature/todo/todo.js"
export const store = configureStore({
    reducer: 
    {
        todo: todoReducer

    }
})