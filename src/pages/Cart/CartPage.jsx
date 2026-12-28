import { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '../../components/common/Container.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import Button from '../../components/common/Button.jsx';
import Modal from '../../components/common/Modal.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import CartList from '../../components/cart/CartList.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { formatPrice } from '../../utils/helpers.js';

export default function CartPage() {
  useDocumentTitle('Корзина');

  const { list, totalCount, totalPrice, changeQuantity, removeFromCart, clearCart, checkout } = useCart();
  const { isAuthenticated } = useAuth();
  const [lastOrder, setLastOrder] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  function handleCheckout() {
    const order = checkout();
    if (order) setLastOrder(order);
  }

  function handleConfirmClear() {
    clearCart();
    setIsConfirmOpen(false);
  }

  return (
    <Container maxWidth={760}>
      <SectionHeader title="Корзина" subtitle="Сервисы, которые вы собираетесь подключить" />

      {lastOrder && (
        <div className="order-success" role="status">
          <strong>Заказ №{String(lastOrder.id).slice(-6)} оформлен</strong>
          <span>Сервисов: {lastOrder.items.length}, {formatPrice(lastOrder.total)} в месяц. История заказов — в <Link to="/profile/orders">личном кабинете</Link>.</span>
        </div>
      )}

      {list.length === 0 ? (
        <EmptyState message="В корзине пока ничего нет.">
          <Link to="/products" className="btn btn-primary">Перейти в каталог сервисов</Link>
        </EmptyState>
      ) : (
        <>
          <CartList items={list} onChangeQuantity={changeQuantity} onRemove={removeFromCart} />

          <div className="cart-total">
            <div>
              <span className="muted">Позиций: {totalCount}</span>
              <strong>Итого в месяц: {formatPrice(totalPrice)}</strong>
              <span className="muted">За год: {formatPrice(totalPrice * 12)}</span>
            </div>
            <div className="card-actions">
              <Button variant="outline" onClick={() => setIsConfirmOpen(true)}>Очистить корзину</Button>
              {isAuthenticated ? (
                <Button onClick={handleCheckout}>Оформить подписку</Button>
              ) : (
                <Link to="/login" state={{ from: { pathname: '/cart' } }} className="btn btn-primary">Войдите, чтобы оформить</Link>
              )}
            </div>
          </div>
        </>
      )}

      <Modal isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)} title="Очистить корзину?">
        <h3>Очистить корзину?</h3>
        <p>Все выбранные сервисы будут удалены из корзины.</p>
        <Button variant="danger" onClick={handleConfirmClear}>Да, очистить</Button>
      </Modal>
    </Container>
  );
}
