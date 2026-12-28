import { useEffect } from 'react';
import PropTypes from 'prop-types';

// HW4, задание 12: плашка уведомления, которая сама скрывается через 3 секунды
export default function Toast({ message, onDismiss }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDismiss, 3000);
    return () => clearTimeout(timer); // cleanup: если сообщение сменилось раньше — старый таймер отменяем
  }, [message, onDismiss]);

  if (!message) return null;
  return <div className="toast">{message}</div>;
}
Toast.propTypes = { message: PropTypes.string, onDismiss: PropTypes.func.isRequired };
