import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Posts = () => {

  const [posts, setPosts] = useState(null)

  const getPosts = async() => {
          try {
              let response = await fetch('https://jsonplaceholder.typicode.com/posts')
              let data = await response.json()
              setPosts(data)
          } catch (error) {
              console.log(error);
          }
      }
  
      useEffect(() => {
          getPosts()
      }, [])



  return (
    <>
    <h1>Posts page</h1>
        <div className="container">
        {posts ? 
        <div className="box">
            {posts.map((post) => (
                <Link to={`/posts/${post.id}`} key={post.id} className="item">
                    <h2>{post.title}</h2>
                    <p>{post.userId}</p>
                </Link>
            ))}
        </div> 
        : <h2>Идет загрузка...</h2>
    }
    </div>
    </>
  )
}

export default Posts