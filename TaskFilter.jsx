import PropTypes from 'prop-types';
import Input from '../../common/Input.jsx';
import Select from '../../common/Select.jsx';

// По описанию поля (type, label, ...) сам выбирает, какой input показать
export default function DynamicField({ field, value, error, onChange }) {
  const label = field.required ? `${field.label} *` : field.label;

  if (field.type === 'select') {
    const options = field.options.split(',').map((option) => option.trim()).filter(Boolean);
    return <Select label={label} options={options} placeholder="Выберите..." value={value} error={error} onChange={onChange} />;
  }

  // number намеренно сделан текстовым полем с цифровой клавиатурой, чтобы можно было ввести «abc» и увидеть ошибку валидации
  const typeProps = field.type === 'number' ? { type: 'text', inputMode: 'decimal' } : { type: field.type };
  return <Input label={label} value={value} error={error} onChange={onChange} {...typeProps} />;
}
DynamicField.propTypes = {
  field: PropTypes.shape({
    id: PropTypes.number.isRequired,
    label: PropTypes.string.isRequired,
    type: PropTypes.oneOf(['text', 'email', 'number', 'select']).isRequired,
    required: PropTypes.bool,
    options: PropTypes.string,
  }).isRequired,
  value: PropTypes.string.isRequired,
  error: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};
