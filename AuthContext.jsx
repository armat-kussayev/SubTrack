import PropTypes from 'prop-types';
import Button from './Button.jsx';

// Блок ошибки; если передан onRetry — показывает кнопку повторной попытки
export default function ErrorMessage({ message, onRetry, retryLabel = 'Повторить запрос' }) {
  return (
    <div className="error-box" role="alert">
      <p>{message}</p>
      {onRetry && <Button variant="primary" onClick={onRetry}>{retryLabel}</Button>}
    </div>
  );
}
ErrorMessage.propTypes = { message: PropTypes.string.isRequired, onRetry: PropTypes.func, retryLabel: PropTypes.string };
