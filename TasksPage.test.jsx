import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderApp, mockFetch, seedSession, testUser } from '../testUtils.jsx';
import { summarizeOrders } from '../../utils/helpers.js';

const item = { id: 2, name: 'Spotify', category: 'Музыка', price: 2490, qty: 2 };

describe('Личная история и аналитика', () => {
  it('гостя сразу отправляет на вход', async () => {
    mockFetch();
    renderApp('/', { guest: true });
    expect(await screen.findByRole('heading', { name: 'Вход' })).toBeInTheDocument();
  });
  it('новый пользователь не видит чужие покупки', async () => {
    mockFetch();
    localStorage.setItem(`subtrack-orders:${testUser.email}`, JSON.stringify([{ id: 1, items: [item], total: 4980 }]));
    seedSession({ ...testUser, email: 'new@mail.com' });
    localStorage.setItem('subtrack-orders:new@mail.com', '[]');
    renderApp('/analytics');
    expect(await screen.findByText('Аналитика начнётся после первой покупки')).toBeInTheDocument();
  });
  it('суммирует цену × места по всем заказам', () => {
    const { monthly, yearly, list } = summarizeOrders([{ items: [item] }, { items: [{ ...item, qty: 1 }] }]);
    expect([monthly, yearly, list.length]).toEqual([7470, 89640, 1]);
  });
});
