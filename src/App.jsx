import { useSelector, useDispatch } from 'react-redux'
import { add, remove, edit } from './features/todo/todoSlice'
import { useState } from 'react'
import './App.css'

function App() {
  const todo = useSelector((state) => state.todo.value)
  const dispatch = useDispatch()

  let [inpVal, setInpVal] = useState("")
  let [editIndex, setEditIndex] = useState(null)

  let inpFunction = (e) => {
    setInpVal(e.target.value)
  }

  let submit = () => {
    if (inpVal === "") {
      alert("please enter a task")
      setEditIndex(null)
      return
    }
    if (editIndex !== null) {
      dispatch(edit({ editIndex, inpVal }))
      setEditIndex(null)
    } else {
      dispatch(add(inpVal))
    }
    setInpVal("")
  }

  let deleteTodo = (index) => {
    dispatch(remove(index))
    setInpVal("")
    setEditIndex(null)
  }

  let editTodo = (index) => {
    setInpVal(todo[index])
    setEditIndex(index)
  }

  return (
    <>
      <div className="main">
        <h1>Todo App</h1>

        <div className="input-group">
          <input type="text" onChange={inpFunction} value={inpVal} />
          <button onClick={submit}>{editIndex !== null ? "Update" : "Add"}</button>
        </div>

        <ul>
          {todo.length === 0 ? <p>Todo Is Empty</p> : todo.map((t, index) => (
            <li key={index}>
              {t}
              <div className="actions">
                <button className="edit" onClick={() => editTodo(index)}>Edit</button>
                <button className="delete" onClick={() => deleteTodo(index)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>

    </>
  )
}

export default App
