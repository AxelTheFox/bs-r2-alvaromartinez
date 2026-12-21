import { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Filters from './components/Filters'
import DeleteModal from './components/DeleteModal'
import EditTaskModal from './components/EditTaskModal'

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("tasks")
      return savedTasks ? JSON.parse(savedTasks) : []
    } catch {
      return []
    }
  })

  const [filter, setFilter] = useState("all")
  const [taskToDelete, setTaskToDelete] = useState(null)
  const [taskToEdit, setTaskToEdit] = useState(null)
  useEffect(() => { localStorage.setItem("tasks", JSON.stringify(tasks)) }, [tasks])

  const addTask = (newTask) => setTasks((prevTasks) => [...prevTasks, newTask])
  const toggleTask = (id) => { setTasks((prevTasks) => prevTasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task)) }

  const requestDelete = (id) => setTaskToDelete(id)
  const confirmDelete = () => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskToDelete))
    setTaskToDelete(null)
  }

  const cancelDelete = () => setTaskToDelete(null)
  
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const saveEditedTask = (updatedTask) => {
  setTasks((prevTasks) => prevTasks.map((task) => task.id === updatedTask.id ? updatedTask : task))

  setTaskToEdit(null)
}

  const pendingTasks = tasks.filter((task) => !task.completed).length
  return (
    <div className="container py-5">
      <h1 className="text-center mb-2">Gestor de tareas</h1>
      <p className="text-center text-muted mb-4">Organiza tus tareas de forma sencilla.</p>
      <TaskForm onAddTask={addTask} />
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 mb-0">Mis tareas</h2>
        <span className="badge text-bg-primary">Pendientes: {pendingTasks}</span>
      </div>
      <Filters currentFilter={filter} onFilterChange={setFilter} />
      <TaskList tasks={filteredTasks} onToggleTask={toggleTask} onDeleteTask={requestDelete} onEditTask={setTaskToEdit} />
      <DeleteModal show={taskToDelete !== null} onCancel={cancelDelete} onConfirm={confirmDelete} />
      <EditTaskModal task={taskToEdit} onSave={saveEditedTask} onCancel={() => setTaskToEdit(null)} />
    </div>
  )
}

export default App