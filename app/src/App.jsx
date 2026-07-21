import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar/Navbar'
import Login from './pages/login/Login'
import About from './pages/about/About'
import Dashboard from './pages/dashboard/Dashboard'
import Signup from './pages/signup/Signup'
import courses from './seeding'

function App() {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<About courses={courses} />} />
      <Route path="/dashboard" element={<Dashboard courses={courses} />} />
    </Routes>
    </>
  )
}

export default App