import { useState } from 'react'

function TaskForm({ onAddTask }) {
    const [title, setTitle] = useState('')
    const [priority, setPriority] = useState('media')
    const [dueDate, setDueDate] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        const cleanTitle = title.trim()
        if (cleanTitle.length < 3) {
            setError('El título debe tener al menos 3 caracteres.')
            return
        }

        // Crear nueva tarea
        const newTask = { id: Date.now(), title: cleanTitle, priority: priority, dueDate: dueDate, completed: false }

        // Enviar tarea a App
        onAddTask(newTask)

        // Limpiar formulario
        setTitle('')
        setPriority('media')
        setDueDate('')
        setError('')
    }

    return (
        <div className="card shadow-sm p-4 mb-4">
            <h2 className="h5 mb-3">Añadir nueva tarea</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="title" className="form-label">Título de la tarea</label>
                    <input type="text" id="title" className={`form-control ${error ? 'is-invalid' : ''}`} placeholder="Escribe una tarea..." value={title} onChange={(e) => {
                        setTitle(e.target.value)
                        setError('')
                    }} />
                    { error && (<div className="invalid-feedback">{error}</div>) }
                </div>
                <div className="mb-3">
                    <label htmlFor="priority" className="form-label">Prioridad</label>
                    <select id="priority" className="form-select" value={priority} onChange={(e) => setPriority(e.target.value)}>
                        <option value="baja">Baja</option>
                        <option value="media">Media</option>
                        <option value="alta">Alta</option>
                    </select>
                </div>
                <div className="mb-3">
                    <label htmlFor="dueDate" className="form-label">Fecha límite</label>
                    <input type="date" id="dueDate" className="form-control" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-primary">Añadir tarea</button>
            </form>
        </div>
    )
}

export default TaskForm
