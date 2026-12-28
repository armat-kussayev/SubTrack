import { useId } from 'react';
import PropTypes from 'prop-types';

// options — массив строк или объектов { value, label }; onChange получает выбранное значение
export default function Select({ label, error, options, placeholder, value, defaultValue, onChange, id, ...rest }) {
  const autoId = useId();
  const selectId = id || autoId;
  const handleChange = onChange ? (event) => onChange(event.target.value, event) : undefined;
  const valueProps = value !== undefined ? { value, onChange: handleChange } : { defaultValue, onChange: handleChange };

  return (
    <div className="form-field">
      {label && <label htmlFor={selectId}>{label}</label>}
      <select id={selectId} aria-invalid={Boolean(error)} {...valueProps} {...rest}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => {
          const { value: optionValue, label: optionLabel } = typeof option === 'string' ? { value: option, label: option } : option;
          return <option key={optionValue} value={optionValue}>{optionLabel}</option>;
        })}
      </select>
      {error && <span className="field-error" role="alert">{error}</span>}
    </div>
  );
}
Select.propTypes = {
  label: PropTypes.string,
  error: PropTypes.string,
  options: PropTypes.array.isRequired,
  placeholder: PropTypes.string,
  value: PropTypes.string,
  defaultValue: PropTypes.string,
  onChange: PropTypes.func,
  id: PropTypes.string,
};
