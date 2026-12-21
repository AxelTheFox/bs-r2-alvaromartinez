import TaskItem from './TaskItem'

function TaskList({ tasks, onToggleTask }) {
    return (
        <div className="card shadow-sm p-3">
            <h2 className="h5 mb-3">Mis tareas</h2>
            { tasks.length === 0 ? (<p className="text-muted text-center mb-0 py-3">No hay tareas todavía. ¡Añade tu primera tarea!</p>) : (
                <div className="list-group">
                    { tasks.map((task) => (<TaskItem key={task.id} task={task} onToggleTask={onToggleTask} />))}
                </div>
            )}
        </div>
    )
}

export default TaskList
