// App.tsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { TaskProvider } from "./context/TaskContext";
import Dashboard from "./Pages/Dashboard";
import TaskForm from "./Pages/AddTask";
import Layout from "./Components/Layout";
// Importar TaskDetail si se hizo...

function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<TaskForm />} />
            {/* <Route path="/task/:id" element={<TaskDetail />} /> */}
          </Route>
        </Routes>
      </BrowserRouter>
    </TaskProvider>
  );
}

export default App;