import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { getUsers } from '../store/users/usersSlice'

const Users = () => {
    
    
    const { title, users } = useSelector((state) => state.users)
    const dispatch = useDispatch()
    
    useEffect(() => {
        dispatch(getUsers())
    }, [])



  return (
    <>
    <h1>{ title }</h1>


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