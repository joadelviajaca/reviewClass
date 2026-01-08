import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import TaskDetail from './Components/TaskDetail'
import Dashboard from './Components/Dashboard'
import Layout from './Components/Layout'
import AddTask from './Components/AddTask'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout></Layout>}>
            <Route index element={<Dashboard />}></Route>
            <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route>
            <Route path='/add' element={<AddTask></AddTask>}></Route>
            <Route path='/task/:id' element={<TaskDetail></TaskDetail>}></Route>
            <Route path="*" element={<Navigate to="/home" />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
