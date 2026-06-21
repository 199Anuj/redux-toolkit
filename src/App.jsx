import { useState } from 'react'
import './App.css'
import AddToDo from './components/AddToDo'

import ToDos from './components/ToDos'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1>Todod APP</h1>
      <AddToDo/>
      <ToDos/>
    </>
  )
}

export default App
