import TaskForm from "./components/Taskform"
import TaskList from "./components/TaskList"
import Filters from "./components/Filters"

function App() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-2">Gestor de tareas</h1>
      <p className="text-center text-muted mb-4">Organiza tus tareas de forma sencilla.</p>
      <TaskForm />
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 mb-0">Mis tareas</h2>
        <span className="badge text-bg-primary">Pendientes: 0</span>
      </div>
      <Filters />
      <TaskList />
    </div>
    
  )
}

export default App