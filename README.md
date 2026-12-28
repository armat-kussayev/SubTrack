# SubTrack

Трекер подписок + магазин сервисов на React (Vite, React Router, Context, Vitest + Testing Library).

## Запуск

```bash
npm ci
npm run dev        # сайт на http://localhost:5173
npm run test:run   # все тесты один раз
npm test           # тесты в режиме наблюдения
npm run build      # production-сборка
```

## Страницы

| Адрес | Что это |
| --- | --- |
| `/` | Главная: сводка по подпискам и фрагменты всех разделов |
| `/products`, `/products/:id` | Единый раздел «Сервисы»: каталог, фильтр «Только мои подписки», поиск, категории, сортировка; страница сервиса со статусом подписки и отзывами |
| `/favorites` | Избранное: сервисы и подписки |
| `/cart` | Корзина, оформление заказа |
| `/profile`, `/profile/orders`, `/profile/settings` | Личный кабинет (защищён, вложенные страницы через `Outlet`) |
| `/login`, `/register` | Вход и регистрация |
|  `/analytics` | Аналитика расходов по купленным сервисам |
| `/users`, `/users/:id` | Сообщество (данные из публичного API) |
| `/tasks` | Задачи-напоминания по подпискам |
| `/patterns` | UI-кит: универсальные компоненты и паттерны |
| `/form-builder` | Конструктор форм (Edit / Preview, Undo / Redo) |
| `/404`, любой неизвестный адрес | Страница «не найдено» |
| `/subscriptions`, `/subscription/:id`, `/catalog` | Старые адреса: перенаправляют в «Сервисы» |

## Структура `src/`

```
components/
  common/      Button, Input, Select, Checkbox, ChoiceGroup, SearchInput, Modal, Card, Loader, ErrorMessage,
               EmptyState, Tabs, Toggle, Accordion, DataLoader, withLoading, ... (без логики конкретных страниц)
  layout/      Header, Footer, MainLayout, Layout (композиция: header / sidebar / children / footer)
  product/     ProductCard, ProductList, ProductFilters, ProductDetails, ProductStats
  cart/        CartItem, CartList
  forms/       RegisterForm, LoginForm, ReviewForm, CustomInput, InputDemos, formBuilder/ (FormProvider, reducer, ...)
  home/ subscription/ tasks/ users/   компоненты соответствующих разделов
pages/         по папке на страницу: Home, Products, ProductDetails, Favorites, Cart, Profile, Login, Register, NotFound, ...
routes/        AppRoutes.jsx, ProtectedRoute.jsx
context/       AuthContext, CartContext, FavoritesContext, ServicesContext, ThemeContext
hooks/         useFetch, useDebounce, useLocalStorage, useDocumentTitle, useForm, useProductFilters
services/      api.js — все адреса и запросы (единая обёртка request)
utils/         helpers.js, validators.js, storage.js
data/          siteData.js — меню, категории, отзывы, соцсети
tests/         setup, testUtils, сценарии (магазин, вход/регистрация, маршруты), паттерны, конструктор форм
```

## Как устроены регистрация и вход

* Регистрация создаёт аккаунт в `localStorage` (учебный вариант без сервера) и сразу выполняет вход.
  Введённое имя становится `username`, все данные формы показываются в профиле.
* Пароль хранится только в виде хеша (`utils/helpers.js → hashPassword`). Это учебная имитация:
  в настоящем приложении пароли хеширует сервер.
* Вход — по email или по имени пользователя + пароль; «Запомнить меня» сохраняет сессию в `localStorage`,
  иначе — в `sessionStorage` (до закрытия вкладки).
* Демо-пользователя нет: войти можно только в собственный аккаунт.
* `/profile` защищён `ProtectedRoute`: гостя отправляют на `/login`, а после входа возвращают на нужную страницу.

## Сервисы и подписки — один раздел

Раньше «Подписки» и «Сервисы» были двумя разделами с одинаковыми функциями. Теперь это один раздел «Сервисы» (`/products`):

* Каталог загружается из `public/api/products.json`. Раздел «Мои подписки» показывает сервисы из заказов текущего пользователя.
* Страница сервиса показывает статус подписки и стоимость за месяц и год. Отзывы хранятся до ухода со страницы.
* Избранное хранится отдельно для каждого аккаунта в `localStorage`.
* Гости переходят на страницу входа. После авторизации открывается запрошенная страница.

## Публикация на GitHub Pages

1. Загрузите содержимое папки проекта в корень репозитория. Проверьте, что видны `.github/workflows/pages.yml`, `.gitignore` и `package.json`.
2. В Settings → Pages выберите GitHub Actions в разделе Source.
3. В Actions → Deploy SubTrack нажмите Run workflow и выберите ветку. После сборки и публикации ссылка появится в разделе deploy.
4. Для публикации обновлений запустите тот же процесс повторно.

Для локального запуска подойдёт Node.js 22. На Pages адрес каталога заканчивается на `/#/products`, чтобы обновление страницы работало без серверных перенаправлений. Локально используется `/products`.
