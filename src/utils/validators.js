// Единое место для правил валидации: их используют формы входа/регистрации и конструктор форм
export const isEmpty = (value) => String(value ?? '').trim() === '';
export const isValidEmail = (value) => /^\S+@\S+\.\S+$/.test(String(value).trim());
export const isNumeric = (value) => !isEmpty(value) && !Number.isNaN(Number(String(value).replace(',', '.')));

export function validateRegistration(values) {
  const errors = {};
  if (isEmpty(values.name)) errors.name = 'Введите имя';
  if (isEmpty(values.email)) errors.email = 'Введите email';
  else if (!isValidEmail(values.email)) errors.email = 'Введите корректный email';
  if (values.password.length < 6) errors.password = 'Пароль должен содержать минимум 6 символов';
  if (values.confirmPassword !== values.password) errors.confirmPassword = 'Пароли не совпадают';
  if (isEmpty(values.age) || Number(values.age) < 18) errors.age = 'Возраст должен быть не меньше 18';
  if (isEmpty(values.country)) errors.country = 'Выберите страну';
  if (isEmpty(values.gender)) errors.gender = 'Выберите пол';
  if (values.skills.length === 0) errors.skills = 'Выберите хотя бы одну категорию';
  return errors;
}

export function validateLogin(values) {
  const errors = {};
  if (isEmpty(values.identifier)) errors.identifier = values.by === 'email' ? 'Введите email' : 'Введите имя пользователя';
  else if (values.by === 'email' && !isValidEmail(values.identifier)) errors.identifier = 'Введите корректный email';
  if (isEmpty(values.password)) errors.password = 'Введите пароль';
  return errors;
}

// Валидация динамической формы из конструктора: обязательность, формат email, число в number
export function validateDynamicForm(fields, values) {
  const errors = {};
  fields.forEach((field) => {
    const value = values[field.id] ?? '';
    if (isEmpty(value)) {
      if (field.required) errors[field.id] = 'Это поле обязательно';
      return; // необязательное пустое поле проверять дальше не нужно
    }
    if (field.type === 'email' && !isValidEmail(value)) errors[field.id] = 'Введите корректный email';
    if (field.type === 'number' && !isNumeric(value)) errors[field.id] = 'Введите число';
  });
  return errors;
}
