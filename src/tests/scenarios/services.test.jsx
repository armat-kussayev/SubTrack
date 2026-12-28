import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { mockFetch, renderApp, seedAccount, seedSession, testUser, submitButton } from '../testUtils.jsx';

// «Подписки» и «Сервисы» объединены: один раздел, в котором есть всё — каталог, мои подписки, отзывы, избранное
describe('Единый раздел «Сервисы»', () => {
  it('в меню нет отдельной вкладки «Подписки», а «Сервисы» есть', async () => {
    mockFetch();
    renderApp('/');
    const nav = (await screen.findAllByRole('navigation'))[0];
    const labels = Array.from(nav.querySelectorAll('a')).map((a) => a.textContent);

    expect(labels).toContain('Сервисы');
    expect(labels).not.toContain('Подписки');
    expect(labels[labels.length - 1]).toBe('О проекте');
  });

  it('кнопка на главной «Перейти в сервисы» открывает раздел «Сервисы»', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/');

    await user.click(await screen.findByRole('button', { name: 'Перейти в сервисы' }));

    expect(await screen.findByRole('heading', { name: 'Сервисы' })).toBeInTheDocument();
    expect(await screen.findByText('Netflix')).toBeInTheDocument();
  });

  it('на главной нет блока «Расходы за месяц»', async () => {
    mockFetch();
    renderApp('/');
    await screen.findByRole('heading', { name: 'Все ваши подписки в одном месте' });

    expect(screen.queryByText('Расходы за месяц')).not.toBeInTheDocument();
  });

  it('старые адреса /subscriptions и /subscription/:id перенаправляют в «Сервисы»', async () => {
    mockFetch();
    const { unmount } = renderApp('/subscriptions');
    expect(await screen.findByRole('heading', { name: 'Сервисы' })).toBeInTheDocument();
    unmount();

    renderApp('/subscription/2');
    expect(await screen.findByRole('heading', { level: 1, name: 'Spotify' })).toBeInTheDocument();
  });

  it('сервис, на который пользователь подписан, помечен статусом подписки', async () => {
    mockFetch();
    renderApp('/products');

    expect(await screen.findByText('Моя подписка: Активна')).toBeInTheDocument();
  });

  it('фильтр «Только мои подписки» оставляет только сервисы с подпиской', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/products');
    await screen.findByText('Spotify');

    await user.click(screen.getByLabelText('Только мои подписки'));

    expect(screen.getByText('Netflix')).toBeInTheDocument();
    expect(screen.queryByText('Spotify')).not.toBeInTheDocument();
    expect(screen.queryByText('Notion')).not.toBeInTheDocument();
  });

  it('на карточке видно количество отзывов', async () => {
    mockFetch();
    renderApp('/products');
    expect(await screen.findByText('(1280 отзывов)')).toBeInTheDocument();
  });

  it('при добавлении в избранное появляется уведомление', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/products');
    await screen.findByText('Netflix');

    await user.click(screen.getAllByRole('button', { name: 'В избранное' })[0]);

    expect(await screen.findByText('Netflix добавлен в избранное')).toBeInTheDocument();
  });

  it('страница сервиса показывает статус подписки и стоимость за месяц и год', async () => {
    mockFetch();
    renderApp('/products/1');

    expect(await screen.findByRole('heading', { level: 1, name: 'Netflix' })).toBeInTheDocument();
    expect(screen.getByText('Моя подписка: Активна')).toBeInTheDocument();
    expect(screen.getByText(/Стоимость: 3\s?990.*мес.*47\s?880.*в год/)).toBeInTheDocument();
  });

  it('отзывы: гость видит приглашение войти, а не форму', async () => {
    mockFetch();
    renderApp('/products/1', { guest: true });

    expect(await screen.findByRole('heading', { name: 'Вход' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Оставить отзыв' })).not.toBeInTheDocument();
  });

  it('отзывы: авторизованный пользователь оставляет отзыв, и он появляется на странице с его username', async () => {
    const user = userEvent.setup();
    mockFetch();
    seedSession();
    renderApp('/products/1');

    await user.type(await screen.findByPlaceholderText(/Поделитесь впечатлением/), 'Отличный сервис, пользуюсь каждый день');
    await user.click(screen.getByRole('button', { name: 'Оставить отзыв' }));

    await screen.findByText('Спасибо, отзыв добавлен!');
    const review = screen.getByText(/Отличный сервис, пользуюсь каждый день/, { selector: 'p' });
    expect(review).toHaveTextContent('@Armat: Отличный сервис, пользуюсь каждый день');
  });

  it('слишком короткий отзыв отклоняется с понятной ошибкой', async () => {
    const user = userEvent.setup();
    mockFetch();
    seedSession();
    renderApp('/products/1');

    await user.type(await screen.findByPlaceholderText(/Поделитесь впечатлением/), 'ок');
    await user.click(screen.getByRole('button', { name: 'Оставить отзыв' }));

    expect(screen.getByText('Отзыв должен быть не короче 10 символов.')).toBeInTheDocument();
  });

  it('после входа с защищённой страницы пользователь возвращается к тому же сервису', async () => {
    const user = userEvent.setup();
    mockFetch();
    seedAccount();
    renderApp('/products/1', { guest: true });
    await screen.findByRole('heading', { name: 'Вход' });
    await user.type(screen.getByLabelText('Email'), 'armat@mail.com');
    await user.type(screen.getByLabelText('Пароль'), 'secret1');
    await user.click(submitButton(screen, 'Войти'));

    expect(await screen.findByRole('heading', { level: 1, name: 'Netflix' })).toBeInTheDocument();
    expect(await screen.findByRole('button', { name: 'Оставить отзыв' })).toBeInTheDocument();
  });
});

describe('Календарь, аналитика и избранное работают с общими данными сервисов', () => {
  it('аналитика считает только по моим подпискам', async () => {
    mockFetch();
    renderApp('/analytics');

    expect(await screen.findByLabelText(/Netflix/)).toBeInTheDocument();
    expect(screen.queryByLabelText(/Spotify/)).not.toBeInTheDocument();
  });

  it('аналитика: отметка «что если отменю» уменьшает итог', async () => {
    const user = userEvent.setup();
    mockFetch();
    renderApp('/analytics');

    await user.click(await screen.findByLabelText(/Netflix/));

    expect(screen.getByText(/экономия/)).toBeInTheDocument();
  });

  it('избранное загружается только для текущего аккаунта', async () => {
    mockFetch();
    localStorage.setItem('subtrack-favorites:other@example.com', JSON.stringify([1]));
    localStorage.setItem(`subtrack-favorites:${testUser.email}`, JSON.stringify([2, 3]));
    renderApp('/favorites');

    await waitFor(() => expect(screen.getByRole('link', { name: 'Notion' })).toBeInTheDocument());
    expect(screen.getByRole('link', { name: 'Spotify' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Netflix' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Избранное' })).toHaveTextContent('2');
  });
});
