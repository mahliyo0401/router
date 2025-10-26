import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Todos = () => {
    const { count } = useSelector((state) => state.users)

  const [todos, setTodos] = useState(null)
  
      const getTodos = async() => {
          try {
              let response = await fetch('https://jsonplaceholder.typicode.com/todos')
              let info = await response.json()
              setTodos(info)
          } catch (error) {
              console.log(error);
          }
      }
  
      useEffect(() => {
          getTodos()
      }, [])


  return (
    <>
    <h1>Todos page</h1>
    <h2>{ count }</h2>
        <div className="container">
        {todos ? 
        <div className="box">
            {todos.map((todo) => (
                <Link to={`/todos/${todo.id}`} key={todo.id} className="item">
                    <h2>{todo.title}</h2>
                    <p>{todo.userId}</p>
                </Link>
            ))}
        </div> 
        : <h2>Идет загрузка...</h2>
    }
    </div>
    </>
  )
}

export default Todos