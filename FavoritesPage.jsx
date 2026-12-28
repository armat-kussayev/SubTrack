import { useMemo } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import Container from '../../components/common/Container.jsx';
import Loader from '../../components/common/Loader.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import ProductDetails from '../../components/product/ProductDetails.jsx';
import ProductReviews from '../../components/product/ProductReviews.jsx';
import { useServices } from '../../context/ServicesContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

export default function ProductDetailsPage() {
  const { id } = useParams(); // id из адреса /products/:id
  const navigate = useNavigate();
  const location = useLocation();

  const { services, loading, error, refetch } = useServices();
  const { items, addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const product = useMemo(() => services.find((service) => service.id === Number(id)), [services, id]);
  useDocumentTitle(product ? product.name : 'Сервис');

  // «Назад»: если страницу открыли по прямой ссылке, истории нет — ведём в каталог
  const goBack = () => (location.key === 'default' ? navigate('/products') : navigate(-1));

  return (
    <Container maxWidth={700}>
      {loading && <Loader />}
      {!loading && error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && !product && (
        <EmptyState message="Такого сервиса нет в каталоге">
          <Link to="/products" className="btn btn-primary">Перейти в каталог</Link>
        </EmptyState>
      )}

      {product && (
        <>
          <ProductDetails
            product={product}
            quantity={items[product.id]?.qty || 0}
            isFavorite={isFavorite(product.id)}
            onAddToCart={addToCart}
            onToggleFavorite={(service) => toggleFavorite(service.id)}
            onBack={goBack}
          />
          <ProductReviews key={product.id} />
        </>
      )}
    </Container>
  );
}
