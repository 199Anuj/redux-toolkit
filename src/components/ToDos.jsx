import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { updateToDo, removeToDo } from '../feature/todo/todo'

const ToDos = () => {

  const todos = useSelector(state => state.todo.todos)
  const dispatch = useDispatch();
  return (
    <div>
      <h1>List of Todos</h1>
      {
        todos.map((todo) => {
         return <li key={todo.id}>
             {todo.text}
             <button
             onClick={()=> {
              console.log("remove to do")
               dispatch(removeToDo(todo.id))
             }}>
              X
             </button>
             <button
             onClick={()=> {
              dispatch(updateToDo({id:todo.id, text: 'new updated value'}))
             }}>Update todo</button>
         </li>
        })
      }
    </div>
  )
}

export default ToDos
