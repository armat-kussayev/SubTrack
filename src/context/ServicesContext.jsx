import { createContext, useContext, useMemo } from 'react';
import PropTypes from 'prop-types';
import { useCart } from './CartContext.jsx';
import useFetch from '../hooks/useFetch.js';
import { PRODUCTS_URL } from '../services/api.js';

// Единый источник данных о сервисах. Каталог, страница сервиса, избранное, аналитика и главная
// берут данные отсюда — запрос к API выполняется один раз, а не на каждой странице.
// «Мои подписки» — это только купленные пользователем сервисы.
const ServicesContext = createContext(null);

export function ServicesProvider({ children }) {
  const { data, loading, error, refetch } = useFetch(PRODUCTS_URL);

  const { orders } = useCart();

  const value = useMemo(() => {
    const owned = new Set(orders.flatMap((order) => order.items.map((item) => item.id)));
    const services = (data ?? []).map(({ subscription, ...service }) =>
      owned.has(service.id) ? { ...service, subscription: { status: 'Активна', colorScheme: 'green' } } : service
    );
    return { services, subscriptions: services.filter((service) => service.subscription), loading, error, refetch };
  }, [data, orders, loading, error, refetch]);

  return <ServicesContext.Provider value={value}>{children}</ServicesContext.Provider>;
}
ServicesProvider.propTypes = { children: PropTypes.node.isRequired };

export function useServices() {
  return useContext(ServicesContext);
}
