import { Link, useLocation } from 'react-router-dom';
import Badge from '../../components/common/Badge.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';

// Вкладка «Профиль»: все данные из формы регистрации + быстрые ссылки на избранное, корзину и заказы
export default function ProfileInfoTab() {
  const { user } = useAuth();
  const { totalCount: cartCount, orders } = useCart();
  const { totalCount: favoritesCount } = useFavorites();
  const justRegistered = useLocation().state?.welcome; // приветствие показываем сразу после регистрации

  return (
    <>
      {justRegistered && (
        <div className="order-success" role="status">
          <strong>Добро пожаловать, @{user.username}!</strong>
          <span>Регистрация прошла успешно, вы вошли в аккаунт. Все ваши данные сохранены в профиле.</span>
        </div>
      )}

      <section className="profile-card">
        <img src={user.avatarUrl} alt={user.name} width="64" height="64" />
        <div className="profile-card-main">
          <h3>@{user.username}</h3>
          <p className="muted">{user.email}</p>
          <Badge label={`Участник с ${user.registeredAt}`} colorScheme="green" />
        </div>

        <ul className="profile-details">
          <li><span className="muted">Страна</span> {user.country}</li>
          <li><span className="muted">Возраст</span> {user.age}</li>
          <li><span className="muted">Пол</span> {user.gender}</li>
          <li><span className="muted">Интересы</span> {user.skills.join(', ')}</li>
          {user.about && <li><span className="muted">О себе</span> {user.about}</li>}
        </ul>

        <ul className="profile-details">
          <li><Link to="/favorites">Избранное: {favoritesCount}</Link></li>
          <li><Link to="/cart">В корзине: {cartCount}</Link></li>
          <li><Link to="/profile/orders">Заказов: {orders.length}</Link></li>
        </ul>
      </section>
    </>
  );
}
