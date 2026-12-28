import { useLocation, useNavigate } from 'react-router-dom';
import Input from '../common/Input.jsx';
import Select from '../common/Select.jsx';
import Checkbox from '../common/Checkbox.jsx';
import Button from '../common/Button.jsx';
import useForm from '../../hooks/useForm.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { validateLogin } from '../../utils/validators.js';

const LOGIN_BY = [
  { value: 'email', label: 'Email' },
  { value: 'username', label: 'Имя пользователя' },
];
const INITIAL_VALUES = { by: 'email', identifier: '', password: '', remember: true };

export default function LoginForm() {
  const { loginWithCredentials } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/profile'; // вернём туда, откуда пользователя отправили на вход
  const { values, errors, setErrors, setField, getFieldProps, handleSubmit, reset } = useForm(INITIAL_VALUES, validateLogin);

  function handleValid(formValues) {
    const result = loginWithCredentials(formValues);
    if (!result.ok) {
      setErrors({ form: result.error });
      return;
    }
    navigate(redirectTo, { replace: true });
  }

  return (
    <form className="register-form" onSubmit={handleSubmit(handleValid)} noValidate>
      <Select label="Войти по" options={LOGIN_BY} {...getFieldProps('by')} />
      <Input
        label={values.by === 'email' ? 'Email' : 'Имя пользователя'}
        type={values.by === 'email' ? 'email' : 'text'}
        {...getFieldProps('identifier')}
      />
      <Input label="Пароль" type="password" autoComplete="current-password" {...getFieldProps('password')} />
      <Checkbox label="Запомнить меня" checked={values.remember} onChange={(checked) => setField('remember', checked)} />
      {errors.form && <p className="field-error" role="alert">{errors.form}</p>}
      <div className="form-actions">
        <Button type="submit">Войти</Button>
        <Button variant="outline" onClick={reset}>Сбросить</Button>
      </div>
    </form>
  );
}
