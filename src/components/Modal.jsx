import React from 'react';
import '../css/Modal.css';

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null; // não renderiza se estiver fechado

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>X</button>
        {children}
      </div>
    </div>
  );
};

export default Modal;