import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
    const links = [
        {url: "/", name: "Пользователи"},
        {url: "/todos", name: "Листы"},
        {url: "/posts", name: "Посты"}
    ]
  return (
    <>
    <div className="nav">
        <Link to="/" className="logo">LOGO</Link>
        <ul className="list">
            {links.map((link) => (
                <li key={link.name}>
                    <NavLink to={link.url} className="link">{link.name}</NavLink>
                </li>
            ))}
        </ul>
    </div>
    </>
  )
}

export default Navbar