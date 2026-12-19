import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Button } from './components/ui/button'
import Navbar from './Pages/Navbar'
import { Input } from './components/ui/input'
import { Textarea } from './components/ui/textarea'
import axios from 'axios'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'

const appRouter = createBrowserRouter([
    {
        path: "/",
        element: <Home/>
    },
    {
      path:"/login",
      element: <Login/>
    }
])
function App() {
  
  return (
     <RouterProvider router={appRouter}/>
  
  )
}

export default App
