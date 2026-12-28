import { useCallback, useState } from 'react';

// Общая логика controlled-форм (значения, ошибки, сброс, отправка) — используется в регистрации и входе
export default function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const setField = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    // как только поле начали править — ошибка именно этого поля исчезает
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  // готовый набор props для Input / Select / ChoiceGroup
  const getFieldProps = (name) => ({ name, value: values[name], error: errors[name], onChange: (value) => setField(name, value) });

  const handleSubmit = (onValid) => (event) => {
    event.preventDefault(); // без этого страница перезагрузится
    const foundErrors = validate(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length === 0) onValid(values);
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
  };

  return { values, errors, setErrors, setField, getFieldProps, handleSubmit, reset };
}
