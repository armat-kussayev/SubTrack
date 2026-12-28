import PropTypes from 'prop-types';

// Группа radio (value — строка) или checkbox (value — массив). onChange получает новое значение целиком.
export default function ChoiceGroup({ legend, type, name, options, value, onChange, error }) {
  function handleChange(option, checked) {
    if (type === 'radio') onChange(option);
    else onChange(checked ? [...value, option] : value.filter((item) => item !== option));
  }

  return (
    <fieldset className="form-field">
      <legend>{legend}</legend>
      <div className="choice-row">
        {options.map((option) => (
          <label key={option} className="choice">
            <input
              type={type}
              name={name}
              value={option}
              checked={type === 'radio' ? value === option : value.includes(option)}
              onChange={(event) => handleChange(option, event.target.checked)}
            />
            {option}
          </label>
        ))}
      </div>
      {error && <span className="field-error" role="alert">{error}</span>}
    </fieldset>
  );
}
ChoiceGroup.propTypes = {
  legend: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['radio', 'checkbox']).isRequired,
  name: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(PropTypes.string).isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.array]).isRequired,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.string,
};
