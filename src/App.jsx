
import './App.css'
import Login from './components/Login'
import Register from './components/Register'
import Welcome from './components/Welcome'
import Dashboard from './components/Dashboard'
import {BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Welcome />}></Route>
      <Route path="/login" element={<Login />}></Route>
      <Route path="/register" element={<Register />}></Route>
      <Route path="/dashboard" element={<Dashboard />}></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
