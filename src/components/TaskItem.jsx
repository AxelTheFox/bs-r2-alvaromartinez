function TaskItem({ task, onToggleTask, onDeleteTask, onEditTask }) {
    // Elegimos el color según la prioridad
    const priorityColors = { baja: 'success', media: 'warning', alta: 'danger' }

    // Traducimos la prioridad
    const priorityNames = { baja: 'Baja', media: 'Media', alta: 'Alta' }

    return (
        <div className="list-group-item d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div className="d-flex align-items-center gap-3">
                <input type="checkbox" className="form-check-input" checked={task.completed} onChange={() => onToggleTask(task.id)} />
                <div>
                    <span className={task.completed ? 'text-decoration-line-through text-muted' : ''}>{task.title}</span>
                    <div className="small text-muted mt-1">Fecha límite: {task.dueDate || 'Sin fecha'}</div>
                </div>
            </div>
            <span className={`badge text-bg-${priorityColors[task.priority]}`}>{priorityNames[task.priority]}</span>
            <div className="d-flex gap-2">
                <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => onEditTask(task)}>Editar</button>
                <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => onDeleteTask(task.id)}>Eliminar</button>
            </div>
        </div>
    )
}

    export default TaskItem
