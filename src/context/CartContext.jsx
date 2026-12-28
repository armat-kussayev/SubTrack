import { createContext, useCallback, useContext, useMemo } from 'react';
import PropTypes from 'prop-types';
import { useAuth } from './AuthContext.jsx';
import useLocalStorage from '../hooks/useLocalStorage.js';

// Корзина сервисов + история заказов. Доступна на всём сайте: каталог, карточка товара, главная, шапка, /cart.
const CartContext = createContext(null);

export function CartProvider({ children }) {
  // items: { [id]: { id, name, category, price, qty } } — храним копию данных товара, чтобы корзина не зависела от каталога
  const owner = useAuth()?.user?.email.toLowerCase() || 'guest';
  const [items, setItems] = useLocalStorage(`subtrack-cart:${owner}`, {});
  const [orders, setOrders] = useLocalStorage(`subtrack-orders:${owner}`, []);

  // useCallback с постоянными зависимостями: функции не меняются между рендерами,
  // поэтому React.memo у ProductCard действительно срабатывает
  const addToCart = useCallback(
    (product) => {
      setItems((prev) => {
        const existing = prev[product.id];
        return {
          ...prev,
          [product.id]: existing
            ? { ...existing, qty: existing.qty + 1 }
            : { id: product.id, name: product.name, category: product.category, price: product.price, qty: 1 },
        };
      });
    },
    [setItems]
  );

  const changeQuantity = useCallback(
    (id, qty) => {
      setItems((prev) => {
        if (!prev[id]) return prev;
        if (qty < 1) {
          const next = { ...prev };
          delete next[id];
          return next;
        }
        return { ...prev, [id]: { ...prev[id], qty } };
      });
    },
    [setItems]
  );

  const removeFromCart = useCallback((id) => changeQuantity(id, 0), [changeQuantity]);
  const clearCart = useCallback(() => setItems({}), [setItems]);

  const list = useMemo(() => Object.values(items), [items]);
  const totalCount = list.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = list.reduce((sum, item) => sum + item.price * item.qty, 0);

  // «Покупка»: корзина превращается в заказ, он попадает в историю, корзина очищается
  function checkout() {
    if (list.length === 0) return null;
    const order = { id: Date.now(), date: new Date().toLocaleDateString('ru-RU'), items: list, total: totalPrice };
    setOrders((prev) => [order, ...prev]);
    setItems({});
    return order;
  }

  const value = { items, list, orders, totalCount, totalPrice, addToCart, changeQuantity, removeFromCart, clearCart, checkout };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
CartProvider.propTypes = { children: PropTypes.node.isRequired };

export function useCart() {
  return useContext(CartContext);
}
