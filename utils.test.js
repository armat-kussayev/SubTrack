import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { PRODUCTS_URL } from '../../services/api.js';
import { mockFetch, renderApp, seedCart } from '../testUtils.jsx';

describe('Магазин сервисов: основные пользовательские сценарии', () => {
  it('открытие каталога: показывает загрузку, затем карточки сервисов и сводку', async () => {
    mockFetch();
    renderApp('/products');

    expect(screen.getByText('Загрузка...')).toBeInTheDocument();
    expect(await screen.findByText('Netflix')).toBeInTheDocument();
    expect(screen.getByText('Spotify')).toBeInTheDocument();
    expect(screen.getByText('Notion')).toBeInTheDocument();
    expect(screen.getByText('Найдено сервисов')).toBeInTheDocument();
  });

  it('состояние ошибки: если API недоступен, показывает сообщение и кнопку повтора', async () => {
    mockFetch({ [PRODUCTS_URL]: new TypeError('Failed to fetch') });
    renderApp('/products');

    expect(await screen.findByRole('alert')).toHaveTextContent('Не удалось связаться с сервером');
    expect(screen.getByRole('button', { name: 'Повторить запрос' })).toBeInTheDocument();
  });

  it('поиск товара: после паузы в наборе остаются только подходящие сервисы', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/products');
    await screen.findByText('Netflix');

    await user.type(screen.getByPlaceholderText(/Поиск по названию/), 'Spot');

    // поиск срабатывает через 500 мс (useDebounce), поэтому ждём исчезновения лишних карточек
    await waitFor(() => expect(screen.queryByText('Netflix')).not.toBeInTheDocument(), { timeout: 2000 });
    expect(screen.getByText('Spotify')).toBeInTheDocument();
    expect(screen.queryByText('Notion')).not.toBeInTheDocument();
  });

  it('пустое состояние: если ничего не найдено, показывает «Сервисы не найдены»', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/products');
    await screen.findByText('Netflix');

    await user.type(screen.getByPlaceholderText(/Поиск по названию/), 'qqqqq');

    expect(await screen.findByText('Сервисы не найдены', {}, { timeout: 2000 })).toBeInTheDocument();
  });

  it('фильтр категории (из адреса) и сортировка: выбор категории оставляет только её сервисы', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/products');
    await screen.findByText('Netflix');

    await user.click(screen.getByRole('button', { name: 'Музыка' }));

    expect(screen.getByText('Spotify')).toBeInTheDocument();
    expect(screen.queryByText('Netflix')).not.toBeInTheDocument();
  });

  it('открытие товара: клик по названию ведёт на /products/:id и показывает описание', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/products');

    await user.click(await screen.findByRole('link', { name: 'Netflix' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Netflix' })).toBeInTheDocument();
    expect(screen.getByText('Сериалы и фильмы в 4K.')).toBeInTheDocument();
  });

  it('кнопка «Назад» на странице товара возвращает в каталог', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/products');
    await user.click(await screen.findByRole('link', { name: 'Netflix' }));
    await screen.findByRole('heading', { level: 1, name: 'Netflix' });

    await user.click(screen.getByRole('button', { name: 'Назад' }));

    expect(await screen.findByText('Найдено сервисов')).toBeInTheDocument();
  });

  it('несуществующий товар: показывает «Такого сервиса нет в каталоге»', async () => {
    mockFetch();
    renderApp('/products/999');
    expect(await screen.findByText('Такого сервиса нет в каталоге')).toBeInTheDocument();
  });

  it('добавление в корзину: счётчик в шапке растёт, а на карточке виден счётчик', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/products');
    await screen.findByText('Netflix');

    await user.click(screen.getAllByRole('button', { name: 'В корзину' })[0]);

    expect(screen.getByRole('link', { name: 'Корзина' })).toHaveTextContent('1');
    expect(screen.getByRole('button', { name: /В корзине \(1\)/ })).toBeInTheDocument();
  });

  it('добавление в избранное: счётчик ♥ в шапке растёт, на странице /favorites виден сервис', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/products');
    await screen.findByText('Netflix');

    await user.click(screen.getAllByRole('button', { name: 'В избранное' })[0]);
    expect(screen.getByRole('link', { name: 'Избранное' })).toHaveTextContent('1');

    await user.click(screen.getByRole('link', { name: 'Избранное' }));
    expect(await screen.findByRole('link', { name: 'Netflix' })).toBeInTheDocument();
  });

  it('удаление товара из корзины: после клика по «Удалить» позиция исчезает', async () => {
    const user = userEvent.setup();
    mockFetch();
    seedCart({ 1: { id: 1, name: 'Netflix', category: 'Видео', price: 300, qty: 2 } });
    renderApp('/cart');

    expect(screen.getByText('Netflix')).toBeInTheDocument();
    expect(screen.getByText('Итого в месяц: 600 ₸')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Удалить' }));

    expect(screen.queryByText('Netflix')).not.toBeInTheDocument();
    expect(screen.getByText('В корзине пока ничего нет.')).toBeInTheDocument();
  });

  it('изменение количества в корзине пересчитывает итог', async () => {
    const user = userEvent.setup();
    mockFetch();
    seedCart({ 1: { id: 1, name: 'Netflix', category: 'Видео', price: 300, qty: 1 } });
    renderApp('/cart');

    await user.click(screen.getByRole('button', { name: 'Увеличить' }));

    expect(screen.getByText('Итого в месяц: 600 ₸')).toBeInTheDocument();
  });

  it('очистка корзины требует подтверждения в модальном окне', async () => {
    const user = userEvent.setup();
    mockFetch();
    seedCart({ 1: { id: 1, name: 'Netflix', category: 'Видео', price: 300, qty: 1 } });
    renderApp('/cart');

    await user.click(screen.getByRole('button', { name: 'Очистить корзину' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Netflix')).toBeInTheDocument(); // пока не подтвердили — всё на месте

    await user.click(screen.getByRole('button', { name: 'Да, очистить' }));
    expect(screen.getByText('В корзине пока ничего нет.')).toBeInTheDocument();
  });
});
