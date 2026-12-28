import PropTypes from 'prop-types';

// onChange получает true/false
export default function Checkbox({ label, checked, onChange, ...rest }) {
  return (
    <label className="choice">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} {...rest} />
      {label}
    </label>
  );
}
Checkbox.propTypes = { label: PropTypes.string.isRequired, checked: PropTypes.bool.isRequired, onChange: PropTypes.func.isRequired };
