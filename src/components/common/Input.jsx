import { forwardRef, useId } from 'react';
import PropTypes from 'prop-types';

// Один компонент для двух режимов:
//   controlled   — <Input value={name} onChange={setName} />   (значение хранит родитель)
//   uncontrolled — <Input defaultValue="John" />               (значение хранит сам DOM)
// onChange получает уже готовое значение (строку), а не событие. forwardRef отдаёт родителю настоящий <input>.
const Input = forwardRef(function Input({ label, error, value, defaultValue, onChange, type = 'text', id, ...rest }, ref) {
  const autoId = useId();
  const inputId = id || autoId;
  const handleChange = onChange ? (event) => onChange(event.target.value, event) : undefined;
  const valueProps = value !== undefined ? { value, onChange: handleChange } : { defaultValue, onChange: handleChange };

  return (
    <div className="form-field">
      {label && <label htmlFor={inputId}>{label}</label>}
      <input ref={ref} id={inputId} type={type} aria-invalid={Boolean(error)} {...valueProps} {...rest} />
      {error && <span className="field-error" role="alert">{error}</span>}
    </div>
  );
});
export default Input;
Input.propTypes = {
  label: PropTypes.string,
  error: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  defaultValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  type: PropTypes.string,
  id: PropTypes.string,
};
