import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, afterEach } from 'vitest';
import UsersPage from '../../pages/Users/UsersPage.jsx';

const users = [
  { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'sincere@april.biz', phone: '1-770-736', company: { name: 'Romaguera-Crona' } },
  { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'shanna@melissa.tv', phone: '010-692', company: { name: 'Deckow-Crist' } },
];

// «поддельный» ответ fetch: ok / status / json() — этого достаточно для useFetch
const okResponse = (data) => ({ ok: true, status: 200, json: async () => data });

function renderPage() {
  // MemoryRouter нужен, потому что в UserCard есть <Link>
  return render(
    <MemoryRouter>
      <UsersPage />
    </MemoryRouter>
  );
}

afterEach(() => {
  vi.unstubAllGlobals(); // возвращаем настоящий fetch
});

describe('UsersPage (асинхронные состояния)', () => {
  it('Loading: пока запрос не завершён, показывает «Загрузка...»', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {}))); // промис, который никогда не завершится
    renderPage();
    expect(screen.getByText('Загрузка...')).toBeInTheDocument();
  });

  it('Success: после ответа API показывает пользователей', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(okResponse(users)));
    renderPage();

    expect(await screen.findByText('Leanne Graham')).toBeInTheDocument();
    expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
    expect(screen.queryByText('Загрузка...')).not.toBeInTheDocument();
  });

  it('Error: если сеть недоступна, показывает понятное сообщение', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    renderPage();

    expect(await screen.findByRole('alert')).toHaveTextContent('Не удалось связаться с сервером');
  });

  it('Error: если сервер вернул 500, показывает сообщение с кодом ошибки', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({}) }));
    renderPage();

    expect(await screen.findByRole('alert')).toHaveTextContent('500');
  });

  it('поиск: пользователь вводит имя — остаётся только подходящий пользователь, без новых запросов', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue(okResponse(users));
    vi.stubGlobal('fetch', fetchMock);
    renderPage();
    await screen.findByText('Leanne Graham');

    await user.type(screen.getByPlaceholderText('Поиск по имени...'), 'Ervin');

    // поиск срабатывает после debounce 500 мс, поэтому ждём
    await waitFor(() => expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument(), { timeout: 2000 });
    expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1); // новый запрос к API не делался
  });

  it('если поиск ничего не нашёл — «Пользователи не найдены», а «Очистить поиск» возвращает полный список', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(okResponse(users)));
    renderPage();
    await screen.findByText('Leanne Graham');

    await user.type(screen.getByPlaceholderText('Поиск по имени...'), 'zzzz');
    expect(await screen.findByText('Пользователи не найдены', {}, { timeout: 2000 })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Очистить поиск' }));
    expect(await screen.findByText('Leanne Graham', {}, { timeout: 2000 })).toBeInTheDocument();
    expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
  });

  it('фильтр по компании показывает только пользователей выбранной компании', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(okResponse(users)));
    renderPage();
    await screen.findByText('Leanne Graham');

    await user.selectOptions(screen.getByRole('combobox', { name: 'Компания' }), 'Deckow-Crist');

    expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
    expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
  });

  it('«Повторить запрос» после ошибки делает новый запрос и показывает данные', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn()
      .mockRejectedValueOnce(new TypeError('Failed to fetch')) // первый запрос — ошибка
      .mockResolvedValueOnce(okResponse(users));               // второй — успех
    vi.stubGlobal('fetch', fetchMock);
    renderPage();

    await screen.findByRole('alert');
    await user.click(screen.getByRole('button', { name: 'Повторить запрос' }));

    expect(await screen.findByText('Leanne Graham')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
