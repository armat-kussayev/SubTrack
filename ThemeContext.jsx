import { useEffect } from 'react';
import PropTypes from 'prop-types';
import Button from './Button.jsx';

// Универсальное модальное окно: что внутри — решает тот, кто его использует (children)
export default function Modal({ isOpen, onClose, title, children }) {
  // закрытие по клавише Escape (слушатель только пока окно открыто)
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(event) => event.stopPropagation()}>
        {children}
        <div className="modal-actions">
          <Button variant="outline" onClick={onClose}>Закрыть (Esc)</Button>
        </div>
      </div>
    </div>
  );
}
Modal.propTypes = { isOpen: PropTypes.bool.isRequired, onClose: PropTypes.func.isRequired, title: PropTypes.string, children: PropTypes.node };
