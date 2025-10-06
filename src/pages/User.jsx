import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const User = () => {
    const [user, setUser] = useState(null)

    let { id } = useParams()

    const getUserById = async() => {
        try {
            let response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            let data = await response.json()
            setUser(data)
        } catch (error) {
            console.log(error);
            
        }
    }

    useEffect(() => {
        getUserById()
    }, [])
  return (
    <>
        <h1>User page</h1>
        <div className="container">
            {user ? 
            <div className="item">
                <h2>Имя: { user.company.name}</h2>
                <p>Улица: { user.address.street}</p>
                <p>Город: { user.address.city}</p>
                <p>Страница: { user.website}</p>
                <p>Зипкод: { user.address.zipcode}</p>
            </div> 
            : <h2>загрузка...</h2>
            }
        </div>
    </>
  )
}

export default User