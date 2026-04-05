import { useState } from 'react'
import Nav from './Components/Nav/Nav.jsx'
import Home from './Components/Home/Home.jsx'
import About from './Components/About/About.jsx'
import Projects from './Components/Project/Projects.jsx'
import Contact from './Components/Contact/Contact.jsx'

function App() {
  
  return (
    <>
      <Nav />
      <Home />
      <About />
      <Projects />
      <Contact />
    </>
  )
}

export default App
