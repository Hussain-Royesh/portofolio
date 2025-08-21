import { useState } from 'react'
import './index.css'

import Navbar from './compoents/Navbar/Navbar.jsx'
import Contact  from './compoents/Contact/Contact.jsx'
import { Route, Routes } from 'react-router-dom'
import Projects from './compoents/Projects/Projects.jsx'
import Home from './compoents/Home/Home.jsx'


function App() {


  return (
<>
  <Navbar/>
    

    <Routes>
      <Route path='' element={<Home/>}></Route>
     <Route path='home' element={<Home/>}></Route>
    <Route path='contact' element={ <Contact/>}/>    
    <Route path='projects' element={<Projects/>}></Route>
   

        </Routes>
</>
  )
}

export default App
