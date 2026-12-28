import { Link } from 'react-router-dom';
import EmptyState from '../../components/common/EmptyState.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { formatPrice } from '../../utils/helpers.js';

// История оформленных заказов (вкладка личного кабинета)
export default function ProfileOrdersTab() {
  const { orders } = useCart();

  if (orders.length === 0) {
    return (
      <EmptyState message="Заказов пока нет">
        <Link to="/products" className="btn btn-primary">Перейти в каталог</Link>
      </EmptyState>
    );
  }

  return (
    <ul className="favorites-list">
      {orders.map((order) => (
        <li key={order.id}>
          <span>Заказ от {order.date}: {order.items.map((i) => `${i.name} (мест: ${i.qty})`).join(', ')}</span>
          <strong>{formatPrice(order.total)}/мес</strong>
        </li>
      ))}
    </ul>
  );
}
