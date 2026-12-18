function Modal({title, children, onClose }) {
  return (
    <dialog className="modal modal-open">
    <div className="modal-box">
        <h3 className="font-bold text-lg">{title}</h3>
      <div className="modal-action">
        {children}
      </div>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </dialog>
  )
}

export default Modal
