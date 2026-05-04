import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {createBrowserRouter,RouterProvider} from "react-router-dom"
import About from './Pages/About.jsx'
import Restaurants from './Pages/Restraunts.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import Stays from './Pages/Stays.jsx'

const router = createBrowserRouter([
  {path:"/",element:<App/>},
  {path:"/restaurants",element:<About/>},
  {path:"/about",element:<Restaurants/>},
  {path:"stays/:stayId",element:<Stays/>}
  ])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
)
