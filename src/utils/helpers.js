import { PATHS } from '../data/icons.js';

export const formatPrice = (amount) => `${amount.toLocaleString('ru-RU')} ₸`;

export const average = (numbers) => (numbers.length === 0 ? 0 : numbers.reduce((sum, n) => sum + n, 0) / numbers.length);

// Иконка сервиса: линейный значок категории на фисташковой плитке
const CATEGORY_ICONS = { Видео: 'video', Музыка: 'music', Работа: 'work', Облако: 'cloud', Игры: 'game' };
export const serviceIcon = (category) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7 -7 38 38"><rect x="-7" y="-7" width="38" height="38" fill="#DCE8C6"/><path d="${PATHS[CATEGORY_ICONS[category] || 'star']}" fill="none" stroke="#3F5A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  )}`;

// УЧЕБНАЯ имитация хеширования пароля, чтобы не хранить его открытым текстом в localStorage.
// В настоящем приложении пароли хеширует сервер (bcrypt/argon2), а не браузер.
export function hashPassword(password) {
  let hash = 5381;
  for (const char of password) hash = ((hash << 5) + hash + char.charCodeAt(0)) | 0;
  return (hash >>> 0).toString(16);
}

export const sumPrices = (services) => services.reduce((sum, service) => sum + service.price, 0);

// Вся математика подписок: только по оформленным заказам. Цена × места, заказы одного сервиса складываются.
export function summarizeOrders(orders) {
  const byId = {};
  orders.forEach(({ items }) =>
    items.forEach(({ id, name, category, price, qty }) => {
      const row = byId[id] || { id, name, category, price: 0, seats: 0 };
      byId[id] = { ...row, price: row.price + price * qty, seats: row.seats + qty };
    })
  );
  const list = Object.values(byId);
  const monthly = sumPrices(list);
  return { list, monthly, yearly: monthly * 12 };
}

export const SORT_OPTIONS = [
  { value: 'default', label: 'Без сортировки' },
  { value: 'price-asc', label: 'Цена: по возрастанию' },
  { value: 'price-desc', label: 'Цена: по убыванию' },
  { value: 'rating', label: 'По рейтингу' },
];

// Поиск по названию + категория + «только мои подписки» + сортировка (чистая функция — легко тестировать и мемоизировать)
export function filterAndSortProducts(products, { search = '', category = 'Все', sort = 'default', onlyMine = false } = {}) {
  const query = search.trim().toLowerCase();
  const result = products.filter(
    (p) => p.name.toLowerCase().includes(query) && (category === 'Все' || p.category === category) && (!onlyMine || Boolean(p.subscription))
  );
  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
  return result;
}
