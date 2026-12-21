function Filters({ currentFilter, onFilterChange }) {
    return (
        <div className="btn-group mb-3" role="group" aria-label="Filtros de tareas">
            <button type="button" className={`btn ${currentFilter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => onFilterChange('all')}>
            Todas</button>
            <button type="button" className={`btn ${currentFilter === 'pending' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => onFilterChange('pending')}>
            Pendientes</button>
            <button type="button" className={`btn ${currentFilter === 'completed' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => onFilterChange('completed')}>
            Completadas</button>
        </div>
    )
}

export default Filters
