import PropTypes from 'prop-types';

// «Ничего нет»: сообщение + при необходимости действие (кнопка или ссылка) через children
export default function EmptyState({ message, description, children }) {
  return (
    <div className="empty-state">
      <p>{message}</p>
      {description && <p className="muted">{description}</p>}
      {children}
    </div>
  );
}
EmptyState.propTypes = { message: PropTypes.string.isRequired, description: PropTypes.string, children: PropTypes.node };
