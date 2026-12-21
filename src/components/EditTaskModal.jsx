import { useState, useEffect } from 'react'

function EditTaskModal({ task, onSave, onCancel }) {
    const [title, setTitle] = useState('')
    const [priority, setPriority] = useState('media')
    const [dueDate, setDueDate] = useState('')
    const [error, setError] = useState('')
    
    useEffect(() => {
        if (task) {
            setTitle(task.title)
            setPriority(task.priority)
            setDueDate(task.dueDate || '')
            setError('')
    }}, [task])
        
    if (!task) return null
        
    const handleSubmit = (e) => {
        e.preventDefault()        
        if (title.trim().length < 3) {
            setError('El título debe tener al menos 3 caracteres.')
            return
        }

        onSave({ ...task, title: title.trim(), priority, dueDate })
    }

    return (
        <>
            <div className="modal-backdrop fade show"></div>
            <div className="modal d-block" tabIndex="-1" role="dialog">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2 className="modal-title fs-5">Editar tarea</h2>
                            <button type="button" className="btn-close" onClick={onCancel} aria-label="Cerrar"></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label htmlFor="editTitle" className="form-label">Título</label>
                                    <input id="editTitle" type="text" className={`form-control ${error ? 'is-invalid' : ''}`} value={title} onChange={(e) => {
                                        setTitle(e.target.value)
                                        setError('')
                                    }} />
                                    {error && (<div className="invalid-feedback">{error}</div>)}
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="editPriority" className="form-label">Prioridad</label>
                                    <select id="editPriority" className="form-select" value={priority} onChange={(e) => setPriority(e.target.value)}>
                                        <option value="baja">Baja</option>
                                        <option value="media">Media</option>
                                        <option value="alta">Alta</option>
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="editDate" className="form-label">Fecha límite</label>
                                    <input id="editDate" type="date" className="form-control" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
                                <button type="submit" className="btn btn-primary">Guardar cambios</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EditTaskModal