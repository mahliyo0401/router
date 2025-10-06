import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Todo = () => {

    const [todo, setTodo] = useState(null)

    let { id } = useParams()

    const getTodoById = async() => {
        try {
            let response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
            let data = await response.json()
            setTodo(data)
        } catch (error) {
            console.log(error);
            
        }
    }

    useEffect(() => {
        getTodoById()
    }, [])

  return (
    <>
      <h1>Todo page</h1>
        <div className="container">
            {todo ? 
            <div className="item">
                <h2>Название: { todo.title}</h2>
                <h2>Цифра: { todo.id}</h2>
            </div> 
            : <h2>загрузка...</h2>
            }
        </div>
    </>
  )
}

export default Todo