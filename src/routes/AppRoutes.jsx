import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

import HomePage from '../pages/Home/HomePage.jsx';
import ProductsPage from '../pages/Products/ProductsPage.jsx';
import ProductDetailsPage from '../pages/ProductDetails/ProductDetailsPage.jsx';
import FavoritesPage from '../pages/Favorites/FavoritesPage.jsx';
import CartPage from '../pages/Cart/CartPage.jsx';
import ProfilePage from '../pages/Profile/ProfilePage.jsx';
import ProfileInfoTab from '../pages/Profile/ProfileInfoTab.jsx';
import ProfileOrdersTab from '../pages/Profile/ProfileOrdersTab.jsx';
import ProfileSettingsTab from '../pages/Profile/ProfileSettingsTab.jsx';
import LoginPage from '../pages/Login/LoginPage.jsx';
import RegisterPage from '../pages/Register/RegisterPage.jsx';
import NotFoundPage from '../pages/NotFound/NotFoundPage.jsx';
import AnalyticsPage from '../pages/Analytics/AnalyticsPage.jsx';
import UsersPage from '../pages/Users/UsersPage.jsx';
import UserDetailsPage from '../pages/UserDetails/UserDetailsPage.jsx';
import TasksPage from '../pages/Tasks/TasksPage.jsx';
import AboutPage from '../pages/About/AboutPage.jsx';
import PatternsPage from '../pages/Patterns/PatternsPage.jsx';
import FormBuilderPage from '../pages/FormBuilder/FormBuilderPage.jsx';

// Старые ссылки вида /subscription/5 теперь ведут на страницу сервиса
function RedirectToProduct() {
  const { id } = useParams();
  return <Navigate to={`/products/${id}`} replace />;
}

// Все маршруты приложения в одном месте. Каждая страница выводится внутри общего MainLayout (через его Outlet).
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Всё остальное доступно только после входа */}
      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="/" element={<HomePage />} />

        {/* Сервисы: каталог, «мои подписки» (фильтр), страница сервиса */}
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/catalog" element={<Navigate to="/products" replace />} /> {/* старый адрес каталога */}

        <Route path="/subscriptions" element={<Navigate to="/products" replace />} /> {/* раздел «Подписки» объединён с «Сервисами» */}
        <Route path="/subscription/:id" element={<RedirectToProduct />} />

        {/* Расходы по подпискам */}
        <Route path="/analytics" element={<AnalyticsPage />} />

        {/* Сообщество и задачи */}
        <Route path="/users" element={<UsersPage />} />
        <Route path="/users/:id" element={<UserDetailsPage />} />
        <Route path="/tasks" element={<TasksPage />} />

        {/* Аккаунт */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        >
          <Route index element={<ProfileInfoTab />} />
          <Route path="orders" element={<ProfileOrdersTab />} />
          <Route path="settings" element={<ProfileSettingsTab />} />
        </Route>

        {/* Информация и инструменты */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/patterns" element={<PatternsPage />} />
        <Route path="/form-builder" element={<FormBuilderPage />} />

        {/* 404 */}
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
