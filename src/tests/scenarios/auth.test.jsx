import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { mockFetch, renderApp, seedAccount, seedSession, testUser, submitButton } from '../testUtils.jsx';

async function fillRegistration(user, { password = 'secret1', confirm = 'secret1' } = {}) {
  await user.type(screen.getByLabelText(/Имя/), 'Armat');
  await user.type(screen.getByLabelText('Email'), 'armat@mail.com');
  await user.type(screen.getByLabelText('Пароль'), password);
  await user.type(screen.getByLabelText('Повторите пароль'), confirm);
  await user.type(screen.getByLabelText('Возраст'), '20');
  await user.selectOptions(screen.getByLabelText('Страна'), 'Казахстан');
  await user.click(screen.getByLabelText('Мужской'));
  await user.click(screen.getByLabelText('Видео'));
}

describe('Регистрация', () => {
  it('пустая форма: показывает ошибки у всех обязательных полей и никуда не переходит', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/register', { guest: true });

    await user.click(screen.getByRole('button', { name: 'Зарегистрироваться' }));

    expect(screen.getByText('Введите имя')).toBeInTheDocument();
    expect(screen.getByText('Введите email')).toBeInTheDocument();
    expect(screen.getByText('Пароль должен содержать минимум 6 символов')).toBeInTheDocument();
    expect(screen.getByText('Выберите страну', { selector: '[role=alert]' })).toBeInTheDocument();
    expect(screen.getByText('Выберите пол')).toBeInTheDocument();
    expect(screen.getByText('Выберите хотя бы одну категорию')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Регистрация' })).toBeInTheDocument();
  });

  it('ошибка поля исчезает, когда пользователь начинает его исправлять', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/register', { guest: true });
    await user.click(screen.getByRole('button', { name: 'Зарегистрироваться' }));
    expect(screen.getByText('Введите имя')).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Имя/), 'A');

    expect(screen.queryByText('Введите имя')).not.toBeInTheDocument();
  });

  it('разные пароли: показывает «Пароли не совпадают»', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/register', { guest: true });
    await fillRegistration(user, { confirm: 'другой1' });

    await user.click(screen.getByRole('button', { name: 'Зарегистрироваться' }));

    expect(screen.getByText('Пароли не совпадают')).toBeInTheDocument();
  });

  it('успешная регистрация: пользователь сразу входит в аккаунт, имя становится username, данные — в профиле', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/register', { guest: true });
    await fillRegistration(user);

    await user.click(screen.getByRole('button', { name: 'Зарегистрироваться' }));

    expect(await screen.findByText(/Добро пожаловать, @Armat/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '@Armat' })).toBeInTheDocument();
    expect(screen.getByText('armat@mail.com')).toBeInTheDocument();
    expect(screen.getByText(/Казахстан/)).toBeInTheDocument();
    expect(screen.getByText(/Видео/)).toBeInTheDocument();
  });

  it('повторная регистрация с тем же email отклоняется', async () => {
    const user = userEvent.setup();
    mockFetch();
    seedAccount();
    renderApp('/register', { guest: true });
    await fillRegistration(user);
    await user.clear(screen.getByLabelText(/Имя/));
    await user.type(screen.getByLabelText(/Имя/), 'Другое');

    await user.click(screen.getByRole('button', { name: 'Зарегистрироваться' }));

    expect(await screen.findByText('Пользователь с таким email уже зарегистрирован')).toBeInTheDocument();
  });

  it('кнопка «Сбросить» очищает поля и ошибки', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/register', { guest: true });
    await user.type(screen.getByLabelText(/Имя/), 'Armat');
    await user.click(screen.getByRole('button', { name: 'Зарегистрироваться' }));

    await user.click(screen.getByRole('button', { name: 'Сбросить' }));

    expect(screen.getByLabelText(/Имя/)).toHaveValue('');
    expect(screen.queryByText('Введите email')).not.toBeInTheDocument();
  });
});

describe('Вход', () => {
  it('на странице входа нет демо-входа: только форма входа и ссылка на регистрацию', () => {
    mockFetch();
    renderApp('/login', { guest: true });

    expect(screen.queryByText(/демо/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Зарегистрироваться' })).toBeInTheDocument();
  });

  it('вход по email и паролю ведёт в профиль', async () => {
    const user = userEvent.setup();
    mockFetch();
    seedAccount();
    renderApp('/login', { guest: true });

    await user.type(screen.getByLabelText('Email'), 'armat@mail.com');
    await user.type(screen.getByLabelText('Пароль'), 'secret1');
    await user.click(submitButton(screen, 'Войти'));

    expect(await screen.findByRole('heading', { name: '@Armat' })).toBeInTheDocument();
  });

  it('вход по имени пользователя (выбор в select)', async () => {
    const user = userEvent.setup();
    mockFetch();
    seedAccount();
    renderApp('/login', { guest: true });

    await user.selectOptions(screen.getByLabelText('Войти по'), 'username');
    await user.type(screen.getByLabelText('Имя пользователя'), 'armat');
    await user.type(screen.getByLabelText('Пароль'), 'secret1');
    await user.click(submitButton(screen, 'Войти'));

    expect(await screen.findByRole('heading', { name: '@Armat' })).toBeInTheDocument();
  });

  it('неверный пароль: показывает ошибку и остаётся на странице входа', async () => {
    const user = userEvent.setup();
    mockFetch();
    seedAccount();
    renderApp('/login', { guest: true });

    await user.type(screen.getByLabelText('Email'), 'armat@mail.com');
    await user.type(screen.getByLabelText('Пароль'), 'wrong-pass');
    await user.click(submitButton(screen, 'Войти'));

    expect(await screen.findByRole('alert')).toHaveTextContent('Неверный логин или пароль');
    expect(screen.getByRole('heading', { name: 'Вход' })).toBeInTheDocument();
  });

  it('валидация: пустая форма и некорректный email', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/login', { guest: true });

    await user.click(submitButton(screen, 'Войти'));
    expect(screen.getByText('Введите email')).toBeInTheDocument();
    expect(screen.getByText('Введите пароль')).toBeInTheDocument();

    await user.type(screen.getByLabelText('Email'), 'not-an-email');
    await user.click(submitButton(screen, 'Войти'));
    expect(screen.getByText('Введите корректный email')).toBeInTheDocument();
  });

  it('сессия сохраняется: после «перезагрузки» пользователь остаётся в аккаунте', async () => {
    mockFetch();
    seedSession();
    renderApp('/profile', { guest: true });

    expect(await screen.findByRole('heading', { name: '@Armat' })).toBeInTheDocument();
  });
});

describe('Защищённый профиль и вложенные маршруты', () => {
  it('гость при попытке открыть /profile перенаправляется на /login', async () => {
    mockFetch();
    renderApp('/profile', { guest: true });

    expect(await screen.findByRole('heading', { name: 'Вход' })).toBeInTheDocument();
  });

  it('после входа пользователь возвращается на страницу, которую хотел открыть', async () => {
    const user = userEvent.setup();
    mockFetch();
    seedAccount();
    renderApp('/profile/orders', { guest: true });
    await screen.findByRole('heading', { name: 'Вход' });

    await user.type(screen.getByLabelText('Email'), 'armat@mail.com');
    await user.type(screen.getByLabelText('Пароль'), 'secret1');
    await user.click(submitButton(screen, 'Войти'));

    expect(await screen.findByText(/Заказ от 01\.12\.2026: Netflix/)).toBeInTheDocument();
  });

  it('авторизованный пользователь видит вложенные страницы профиля через Outlet', async () => {
    const user = userEvent.setup();
    mockFetch();
    seedSession();
    localStorage.setItem(`subtrack-orders:${testUser.email}`, '[]');
    renderApp('/profile', { guest: true });
    await screen.findByRole('heading', { name: '@Armat' });

    await user.click(screen.getByRole('link', { name: 'Заказы' }));
    expect(await screen.findByText('Заказов пока нет')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Настройки' }));
    expect(await screen.findByRole('button', { name: 'Переключить тему' })).toBeInTheDocument();
  });

  it('выход из аккаунта возвращает на страницу входа и удаляет токен', async () => {
    const user = userEvent.setup();
    mockFetch();
    seedSession();
    renderApp('/profile/settings', { guest: true });

    await user.click(await screen.findByRole('button', { name: 'Выйти из аккаунта' }));

    expect(await screen.findByRole('heading', { name: 'Вход' })).toBeInTheDocument();
    expect(localStorage.getItem('subtrack-token')).toBeNull();
  });
});
