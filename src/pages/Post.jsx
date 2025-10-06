import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Post = () => {

  const [post, setPost] = useState(null)

  let { id } = useParams()

    const getPostById = async() => {
        try {
            let response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            let data = await response.json()
            setPost(data)
        } catch (error) {
            console.log(error);
            
        }
    }

    useEffect(() => {
        getPostById()
    }, [])

  return (
    <>
      <h1>Post page</h1>
        <div className="container">
            {post ? 
            <div className="item">
                <h2>Название: { post.id}</h2>
                <h2>Описание: { post.body }</h2>
            </div> 
            : <h2>загрузка...</h2>
            }
        </div>
    </>
  )
}

export default Post