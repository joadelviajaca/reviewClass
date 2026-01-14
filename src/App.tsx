import './App.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import TaskDetail from './Components/TaskDetail'
import Dashboard from './Components/Dashboard'
import Layout from './Components/Layout'
import AddTask from './Components/AddTask'
import { TaskProvider } from './context/TaskContext'

function App() {

  return (
    <>
    <TaskProvider>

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
    </TaskProvider>
    </>
  )
}

export default App
