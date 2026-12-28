import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import CartPage from '../../pages/Cart/CartPage.jsx';
import { CartProvider } from '../../context/CartContext.jsx';
import { AuthProvider } from '../../context/AuthContext.jsx';
import { seedSession } from '../testUtils.jsx';

// кладём товар в «сохранённую» корзину до рендера — CartProvider читает её из localStorage
const seedCart = () =>
  localStorage.setItem('subtrack-cart:guest', JSON.stringify({ 1: { id: 1, name: 'Тестовый сервис', category: 'Видео', price: 300, qty: 2 } }));

function renderCart() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <CartProvider>
          <CartPage />
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('CartPage', () => {
  it('пустая корзина показывает сообщение и ссылку на каталог', () => {
    renderCart();
    expect(screen.getByText('В корзине пока ничего нет.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Перейти в каталог сервисов' })).toBeInTheDocument();
  });

  it('показывает позицию и считает итог (300 ₸ × 2 = 600 ₸)', () => {
    seedCart();
    renderCart();
    expect(screen.getByText('Тестовый сервис')).toBeInTheDocument();
    expect(screen.getByText('Итого в месяц: 600 ₸')).toBeInTheDocument();
  });

  it('кнопка «Удалить» убирает позицию из корзины', async () => {
    const user = userEvent.setup();
    seedCart();
    renderCart();

    await user.click(screen.getByRole('button', { name: 'Удалить' }));

    expect(screen.queryByText('Тестовый сервис')).not.toBeInTheDocument();
    expect(screen.getByText('В корзине пока ничего нет.')).toBeInTheDocument();
  });

  it('гость вместо оформления видит ссылку на вход', () => {
    seedCart();
    renderCart();
    expect(screen.getByRole('link', { name: 'Войдите, чтобы оформить' })).toBeInTheDocument();
  });

  it('авторизованный пользователь оформляет заказ — корзина очищается', async () => {
    const user = userEvent.setup();
    seedCart();
    localStorage.setItem('subtrack-cart:armat@mail.com', localStorage.getItem('subtrack-cart:guest'));
    seedSession(); // AuthProvider через 400 мс «восстановит сессию» по токену и данным пользователя
    renderCart();

    await user.click(await screen.findByRole('button', { name: 'Оформить подписку' }));

    expect(await screen.findByRole('status')).toHaveTextContent('оформлен');
    expect(screen.getByText('В корзине пока ничего нет.')).toBeInTheDocument();
  });
});
