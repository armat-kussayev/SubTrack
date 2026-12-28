import { Link } from 'react-router-dom';
import Container from '../../components/common/Container.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import Button from '../../components/common/Button.jsx';
import Loader from '../../components/common/Loader.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { useServices } from '../../context/ServicesContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { formatPrice } from '../../utils/helpers.js';

// Избранные сервисы
export default function FavoritesPage() {
  useDocumentTitle('Избранное');

  const { services, loading, error, refetch } = useServices();
  const { favoriteIds, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();

  const favoriteServices = services.filter((service) => favoriteIds.includes(service.id));

  return (
    <Container>
      <SectionHeader title="Избранное" subtitle="Сервисы, которые вы отметили сердечком" />

      {loading && <Loader />}
      {!loading && error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && favoriteServices.length === 0 && (
        <EmptyState message="В избранном пока ничего нет">
          <Link to="/products" className="btn btn-primary">Перейти в каталог сервисов</Link>
        </EmptyState>
      )}

      {!loading && !error && favoriteServices.length > 0 && (
        <ul className="favorites-list">
          {favoriteServices.map((service) => (
            <li key={service.id}>
              <Link to={`/products/${service.id}`}>{service.name}</Link>
              <span>{formatPrice(service.price)}</span>
              <div className="card-actions">
                <Button onClick={() => addToCart(service)}>В корзину</Button>
                <Button variant="outline" onClick={() => toggleFavorite(service.id)}>Убрать</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
