// расширяет expect матчерами toBeInTheDocument, toBeChecked, toHaveTextContent и т.д.
import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';

// jsdom не реализует часть браузерных API, которые использует приложение
window.matchMedia = window.matchMedia || ((query) => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} }));
window.scrollTo = vi.fn();

// корзина, задачи, аккаунты и сессия хранятся в браузерном хранилище, а fetch подменяется в тестах —
// чистим всё, чтобы тесты не влияли друг на друга
afterEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  vi.unstubAllGlobals();
});
