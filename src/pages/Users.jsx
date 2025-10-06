import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'


const Users = () => {

    const [users, setUsers] = useState(null)

    const getUsers = async() => {
        try {
            let response = await fetch('https://jsonplaceholder.typicode.com/users')
            let data = await response.json()
            setUsers(data)
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getUsers()
    }, [])

  return (
    <>
    <h1>Users page</h1>
    <div className="container">
        {users ? 
        <div className="box">
            {users.map((item) => (
                <Link to={`/users/${item.id}`} key={item.id} className="item">
                    <h2>{item.name}</h2>
                     <p>{item.username}</p>
                    <p>{item.email}</p>
                </Link>
            ))}
        </div> 
        : <h2>Идет загрузка...</h2>
    }
    </div>
    </>
  )
}

export default Users