import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import App from '../App.jsx';
import { hashPassword } from '../utils/helpers.js';
import { PRODUCTS_URL, USERS_URL } from '../services/api.js';

export const products = [
  // Netflix — «моя подписка» (есть поле subscription), остальные сервисы — просто из каталога
  { id: 1, name: 'Netflix', category: 'Видео', price: 3990, rating: 4.6, reviews: 1280, description: 'Сериалы и фильмы в 4K.',
    subscription: { status: 'Активна', colorScheme: 'green', billingDay: 3, prevMonthPrice: 3990 } },
  { id: 2, name: 'Spotify', category: 'Музыка', price: 2490, rating: 4.9, reviews: 2140, description: 'Музыка без рекламы.' },
  { id: 3, name: 'Notion', category: 'Работа', price: 4200, rating: 4.7, reviews: 860, description: 'Заметки и задачи.' },
];

export const testUser = {
  name: 'Armat', username: 'Armat', email: 'armat@mail.com', avatarUrl: 'data:,', role: 'Личный тариф',
  age: 20, country: 'Казахстан', gender: 'Мужской', skills: ['Видео'], about: '', registeredAt: '01.01.2026',
};

// «Поддельный» fetch: адрес -> данные. Для неизвестных адресов отвечает 404, значение-ошибка имитирует сбой сети.
export function mockFetch(routes = { [PRODUCTS_URL]: products, [USERS_URL]: [] }) {
  const fetchMock = vi.fn(async (url) => {
    const key = String(url);
    if (!(key in routes)) return { ok: false, status: 404, json: async () => ({}) };
    if (routes[key] instanceof Error) throw routes[key];
    return { ok: true, status: 200, json: async () => routes[key] };
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

// Готовая сессия (как будто пользователь уже входил) и готовый зарегистрированный аккаунт
export const seedSession = (user = testUser) => {
  localStorage.setItem('subtrack-token', 'test-token');
  localStorage.setItem('subtrack-user', JSON.stringify(user));
};
export const seedAccount = (password = 'secret1') =>
  localStorage.setItem('subtrack-accounts', JSON.stringify([{ ...testUser, passwordHash: hashPassword(password) }]));
export const seedCart = (items) => localStorage.setItem(`subtrack-cart:${testUser.email}`, JSON.stringify(items));

// Всё приложение целиком (провайдеры + маршруты) на нужном адресе
export function renderApp(route = '/', { guest = false } = {}) {
  // сайт закрыт для гостей: по умолчанию входим и даём пользователю купленный Netflix
  if (!guest && !localStorage.getItem('subtrack-token') && !sessionStorage.getItem('subtrack-token')) seedSession();
  const ordersKey = `subtrack-orders:${testUser.email}`;
  if (!localStorage.getItem(ordersKey)) localStorage.setItem(ordersKey, JSON.stringify([{ id: 1, date: '01.12.2026', items: [{ ...products[0], qty: 1 }], total: 3990 }]));
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>
  );
}

// В шапке тоже есть кнопка «Войти» — нужная нам кнопка отправки формы имеет type="submit"
export const submitButton = (screen, name) => screen.getAllByRole('button', { name }).find((button) => button.getAttribute('type') === 'submit');
