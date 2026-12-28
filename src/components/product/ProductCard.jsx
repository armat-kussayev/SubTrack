import { memo } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import Card from '../common/Card.jsx';
import Button from '../common/Button.jsx';
import Badge from '../common/Badge.jsx';
import RatingStars from '../common/RatingStars.jsx';
import { formatPrice, serviceIcon } from '../../utils/helpers.js';

// Карточка сервиса в каталоге.
// React.memo здесь оправдан: страница каталога перерисовывается на каждую набранную букву поиска и на каждое добавление
// в корзину, а карточек десятки. Props стабильны (product — та же ссылка, функции обёрнуты в useCallback),
// поэтому перерисовывается только та карточка, у которой реально что-то изменилось (например, quantity).
function ProductCard({ product, quantity, isFavorite, onAddToCart, onToggleFavorite }) {
  const { subscription } = product; // есть только у сервисов, на которые пользователь уже подписан

  return (
    <Card className="product-card">
      <div className="card-head">
        <img src={serviceIcon(product.category)} alt="" width="48" height="48" />
        <h3><Link to={`/products/${product.id}`}>{product.name}</Link></h3>
      </div>
      <p className="muted">{product.category}</p>
      {subscription && <Badge label={`Моя подписка: ${subscription.status}`} colorScheme={subscription.colorScheme} />}
      <RatingStars score={product.rating} reviewsCount={product.reviews} />
      <strong className="price">{formatPrice(product.price)} / мес</strong>
      <div className="card-actions">
        <Button onClick={() => onAddToCart(product)}>{quantity > 0 ? `В корзине (${quantity}) · ещё` : 'В корзину'}</Button>
        <Button variant={isFavorite ? 'secondary' : 'outline'} onClick={() => onToggleFavorite(product)} aria-label={isFavorite ? 'Убрать из избранного' : 'В избранное'}>
          <Icon name="heart" filled={isFavorite} />
        </Button>
      </div>
    </Card>
  );
}
ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number, name: PropTypes.string, category: PropTypes.string, price: PropTypes.number, rating: PropTypes.number, reviews: PropTypes.number,
    subscription: PropTypes.shape({ status: PropTypes.string, colorScheme: PropTypes.string }),
  }).isRequired,
  quantity: PropTypes.number.isRequired,
  isFavorite: PropTypes.bool.isRequired,
  onAddToCart: PropTypes.func.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
};

export default memo(ProductCard);
