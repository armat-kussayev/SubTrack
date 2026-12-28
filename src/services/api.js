// Все адреса и запросы к API собраны здесь — компоненты ничего не знают про fetch и URL
const USERS_API = 'https://jsonplaceholder.typicode.com';

export const PRODUCTS_URL = import.meta.env.BASE_URL + 'api/products.json'; // файл лежит в public/api и отдаётся сервером как обычный API-ответ
export const USERS_URL = `${USERS_API}/users`;
export const userUrl = (id) => `${USERS_API}/users/${id}`;
export const userPostsUrl = (id) => `${USERS_API}/users/${id}/posts`;

// Единая обёртка над fetch: проверка статуса (fetch сам не бросает ошибку на 404/500) и понятные сообщения
export async function request(url, options) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (err) {
    if (err.name === 'AbortError') throw err; // запрос отменён нами — не ошибка для пользователя
    throw new Error('Не удалось связаться с сервером. Проверьте подключение к интернету.');
  }
  if (!response.ok) {
    throw new Error(
      response.status === 404 ? 'Ничего не найдено (ошибка 404).' : `Сервер вернул ошибку ${response.status}. Попробуйте позже.`
    );
  }
  return response.json();
}

export const getProducts = (options) => request(PRODUCTS_URL, options);
export const getUsers = (options) => request(USERS_URL, options);
