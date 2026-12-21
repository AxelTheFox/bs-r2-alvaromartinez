import { useState } from 'react'

import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Filters from './components/Filters'

function App() {
  const [tasks, setTasks] = useState([])
  const addTask = (newTask) => {
    const taskWithId = { ...newTask, id: Date.now() }
    setTasks([...tasks, taskWithId])
  }

  return (
    <div className="container py-5">
      <h1 className="text-center mb-2">Gestor de tareas</h1>
      <p className="text-center text-muted mb-4">Organiza tus tareas de forma sencilla.</p>
      <TaskForm onAddTask={addTask} />
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 mb-0">Mis tareas</h2>
        <span className="badge text-bg-primary">Pendientes: {tasks.filter(task => !task.completed).length}</span>
      </div>
      <Filters />
      <TaskList />
    </div>
  )
}

export default App