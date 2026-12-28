import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '../../common/Button.jsx';
import EmptyState from '../../common/EmptyState.jsx';
import DynamicField from './DynamicField.jsx';
import { useFormContext } from './FormProvider.jsx';

// variant="structure" — живая структура формы (обновляется при каждом изменении в редакторе)
// variant="form"      — форма так, как её увидит конечный пользователь: валидация + Submit + результат
export default function FormPreview({ variant }) {
  const { fields, values, errors, setValue, resetForm, validate } = useFormContext();
  const [submitted, setSubmitted] = useState(null);

  if (variant === 'structure') {
    return (
      <section className="form-structure">
        <h3>Структура формы</h3>
        <pre>{JSON.stringify(fields, null, 2)}</pre>
      </section>
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) {
      setSubmitted(null);
      return;
    }
    // показываем объект «название поля → введённое значение»
    setSubmitted(Object.fromEntries(fields.map((field) => [field.label, values[field.id] ?? ''])));
  }

  function handleReset() {
    resetForm();
    setSubmitted(null);
  }

  if (fields.length === 0) return <EmptyState message="В форме нет полей" description="Вернитесь в режим Edit и добавьте поля." />;

  return (
    <section>
      <form className="register-form" onSubmit={handleSubmit} noValidate>
        {fields.map((field) => (
          <DynamicField key={field.id} field={field} value={values[field.id] ?? ''} error={errors[field.id]} onChange={(value) => setValue(field.id, value)} />
        ))}
        <div className="form-actions">
          <Button type="submit">Submit</Button>
          <Button variant="outline" onClick={handleReset}>Сбросить</Button>
        </div>
      </form>

      {submitted && (
        <div className="user-data">
          <p className="field-success" role="status">Форма отправлена</p>
          <pre>{JSON.stringify(submitted, null, 2)}</pre>
        </div>
      )}
    </section>
  );
}
FormPreview.propTypes = { variant: PropTypes.oneOf(['structure', 'form']).isRequired };
