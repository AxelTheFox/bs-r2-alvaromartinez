function DeleteModal({ show, onCancel, onConfirm }) {
    if (!show) return null
    return (
        <>
            <div className="modal-backdrop fade show"></div>
            <div className="modal d-block" tabIndex="-1" role="dialog" aria-modal="true" aria-labelledby="deleteModalTitle">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2 className="modal-title fs-5" id="deleteModalTitle">Confirmar eliminación</h2>
                            <button type="button" className="btn-close" aria-label="Cerrar" onClick={onCancel}></button>
                        </div>
                        <div className="modal-body">¿Estás seguro de que deseas eliminar esta tarea? Esta acción no se puede deshacer.</div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
                            <button type="button" className="btn btn-danger" onClick={onConfirm}>Eliminar</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default DeleteModal