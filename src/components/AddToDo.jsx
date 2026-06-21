import React,{useState} from 'react'
import {useDispatch} from 'react-redux'
import { addToDo } from '../feature/todo/todo';
const AddToDo = () => {
  const [input, setInput] = useState('');
   const dispatch = useDispatch();
  const addToDoHandler= (e) => {
      e.preventDefault();
      dispatch(addToDo(input));
      setInput('');
  }

  return ( <form
                onSubmit={(e)=> {addToDoHandler(e)}}> 
    <input type="text" placeholder="Enter text..."
    value={input}
    onChange={(e) => {setInput(e.target.value)}} /> 
    <button type="submit"> 
        Add 
        </button>
         </form> 
         );
}

export default AddToDo
