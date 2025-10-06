import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Users from "./pages/Users"
import Todos from "./pages/Todos"
import Posts from "./pages/Posts"
import NotFound from "./pages/NotFound"
import Post from "./pages/Post"
import Todo from "./pages/Todo"
import User from "./pages/User"


function App() {
 
  return (
    <>
     <Navbar/>
     <Routes>
      <Route path="/" element={<Users/>}/>
      <Route path="/users/:id" element={<User/>}/>
      <Route path="/todos" element={<Todos/>}/>
      <Route path="/todos/:id" element={<Todo/>}/>
      <Route path="/posts" element={<Posts/>}/>
      <Route path="/posts/:id" element={<Post/>}/>
      <Route path="*" element={<NotFound/>}/>
     </Routes>
    </>
  )
}

export default App
