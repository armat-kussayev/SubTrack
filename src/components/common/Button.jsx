import PropTypes from 'prop-types';

// Универсальная кнопка: содержимое — через children, внешний вид — через variant
export default function Button({ children, variant = 'primary', disabled = false, onClick, type = 'button', ...rest }) {
  return (
    <button type={type} className={`btn btn-${variant}`} disabled={disabled} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'danger', 'outline']),
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
};
