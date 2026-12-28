import { useNavigate } from 'react-router-dom';
import Input from '../common/Input.jsx';
import Select from '../common/Select.jsx';
import ChoiceGroup from '../common/ChoiceGroup.jsx';
import Button from '../common/Button.jsx';
import useForm from '../../hooks/useForm.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { categories, icon } from '../../data/siteData.js';
import { validateRegistration } from '../../utils/validators.js';

const COUNTRIES = ['Казахстан', 'Россия', 'Узбекистан', 'Кыргызстан', 'Другая'];
const GENDERS = ['Мужской', 'Женский'];
// интересы пользователя — категории подписок SubTrack
const INTEREST_OPTIONS = categories.filter((category) => category !== 'Все');
const INITIAL_VALUES = { name: '', email: '', password: '', confirmPassword: '', age: '', country: '', gender: '', skills: [], about: '' };

export default function RegisterForm() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const { values, setErrors, getFieldProps, handleSubmit, reset } = useForm(INITIAL_VALUES, validateRegistration);

  function handleValid(formValues) {
    const name = formValues.name.trim();
    // Имя становится username, все введённые данные попадают в профиль (пароль хранится только в виде хеша)
    const result = register({
      name,
      username: name,
      email: formValues.email.trim(),
      password: formValues.password,
      avatarUrl: icon(name.charAt(0).toUpperCase(), '#2F5BFF'),
      role: 'Личный тариф',
      age: Number(formValues.age),
      country: formValues.country,
      gender: formValues.gender,
      skills: formValues.skills,
      about: formValues.about.trim(),
      registeredAt: new Date().toLocaleDateString('ru-RU'),
    });
    if (!result.ok) {
      setErrors({ [result.field]: result.error }); // например, «email уже зарегистрирован»
      return;
    }
    // регистрация сразу выполняет вход; в профиле пользователь увидит приветствие и все свои данные
    navigate('/profile', { state: { welcome: true } });
  }

  return (
    // noValidate — чтобы браузер не перехватывал отправку: валидацию и тексты ошибок делаем сами
    <form className="register-form" onSubmit={handleSubmit(handleValid)} noValidate>
      <Input label="Имя (будет вашим username)" placeholder="Как к вам обращаться" autoComplete="username" {...getFieldProps('name')} />
      <Input label="Email" type="email" placeholder="you@example.com" autoComplete="email" {...getFieldProps('email')} />
      <Input label="Пароль" type="password" placeholder="Минимум 6 символов" autoComplete="new-password" {...getFieldProps('password')} />
      <Input label="Повторите пароль" type="password" autoComplete="new-password" {...getFieldProps('confirmPassword')} />
      <Input label="Возраст" type="number" min="0" {...getFieldProps('age')} />
      <Select label="Страна" options={COUNTRIES} placeholder="Выберите страну" {...getFieldProps('country')} />
      <ChoiceGroup legend="Пол" type="radio" options={GENDERS} {...getFieldProps('gender')} />
      <ChoiceGroup legend="Какие подписки вас интересуют" type="checkbox" options={INTEREST_OPTIONS} {...getFieldProps('skills')} />

      <div className="form-field">
        <label htmlFor="about">О себе</label>
        <textarea
          id="about"
          rows={3}
          placeholder="На какие сервисы тратите больше всего?"
          value={values.about}
          onChange={(event) => getFieldProps('about').onChange(event.target.value)}
        />
      </div>

      <div className="form-actions">
        <Button type="submit">Зарегистрироваться</Button>
        <Button variant="outline" onClick={reset}>Сбросить</Button>
      </div>
    </form>
  );
}
