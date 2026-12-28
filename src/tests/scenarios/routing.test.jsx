import { screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { mockFetch, renderApp } from '../testUtils.jsx';

describe('Маршрутизация', () => {
  it.each([
    ['/products', 'Сервисы'],
    ['/favorites', 'Избранное'],
    ['/cart', 'Корзина'],
    ['/login', 'Вход'],
    ['/register', 'Регистрация'],
    ['/analytics', 'Аналитика'],
    ['/tasks', 'Задачи по подпискам'],
    ['/patterns', 'UI-кит'],
    ['/form-builder', 'Конструктор форм'],
  ])('страница %s открывается', async (path, heading) => {
    mockFetch();
    renderApp(path, { guest: ['/login', '/register'].includes(path) });
    expect(await screen.findByRole('heading', { name: heading })).toBeInTheDocument();
  });

  it('главная страница открывается', async () => {
    mockFetch();
    renderApp('/');
    expect(await screen.findByRole('heading', { name: 'Все ваши подписки в одном месте' })).toBeInTheDocument();
  });

  it('неизвестный URL показывает 404', async () => {
    mockFetch();
    renderApp('/такой-страницы-нет');
    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
  });

  it('адрес /404 тоже показывает страницу «не найдено»', () => {
    mockFetch();
    renderApp('/404');
    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
  });

  it('старый адрес /catalog перенаправляет в /products', async () => {
    mockFetch();
    renderApp('/catalog');
    expect(await screen.findByRole('heading', { name: 'Сервисы' })).toBeInTheDocument();
  });

  it('во всех страницах есть общий каркас: шапка с навигацией и подвал, «О проекте» — последняя вкладка', async () => {
    mockFetch();
    renderApp('/about');
    const nav = (await screen.findAllByRole('navigation'))[0];
    const links = Array.from(nav.querySelectorAll('a')).map((a) => a.textContent);
    expect(links[links.length - 1]).toBe('О проекте');
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('защищённые страницы недоступны без авторизации', async () => {
    mockFetch();
    renderApp('/profile/settings', { guest: true });
    expect(await screen.findByRole('heading', { name: 'Вход' })).toBeInTheDocument();
  });
});
