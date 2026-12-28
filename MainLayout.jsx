import PropTypes from 'prop-types';
import Input from '../../common/Input.jsx';
import Select from '../../common/Select.jsx';
import Checkbox from '../../common/Checkbox.jsx';
import Button from '../../common/Button.jsx';
import { FIELD_TYPES } from './formReducer.js';
import { useFormContext } from './FormProvider.jsx';

// Редактор ОДНОГО поля: название, тип, обязательность, удаление. Состояние берёт из Context.
export default function FieldEditor({ field }) {
  const { updateField, removeField } = useFormContext();

  return (
    <div className="field-editor">
      <Input label="Название поля" value={field.label} onChange={(label) => updateField(field.id, { label })} />
      <Select label="Тип" options={FIELD_TYPES} value={field.type} onChange={(type) => updateField(field.id, { type })} />
      {field.type === 'select' && (
        <Input label="Варианты через запятую" value={field.options} onChange={(options) => updateField(field.id, { options })} />
      )}
      <div className="field-editor-actions">
        <Checkbox label="Обязательное" checked={field.required} onChange={(required) => updateField(field.id, { required })} />
        <Button variant="danger" onClick={() => removeField(field.id)}>Удалить</Button>
      </div>
    </div>
  );
}
FieldEditor.propTypes = {
  field: PropTypes.shape({ id: PropTypes.number, label: PropTypes.string, type: PropTypes.string, required: PropTypes.bool, options: PropTypes.string }).isRequired,
};
