import PropTypes from 'prop-types';
import Icon from '../common/Icon.jsx';
import Button from '../common/Button.jsx';
import Badge from '../common/Badge.jsx';
import RatingStars from '../common/RatingStars.jsx';
import { formatPrice, serviceIcon } from '../../utils/helpers.js';

// Подробная карточка сервиса. Только отображение: данные и действия приходят через props.
export default function ProductDetails({ product, quantity, isFavorite, onAddToCart, onToggleFavorite, onBack }) {
  const { subscription } = product;

  return (
    <article className="product-details">
      <div className="detail-head">
        <img src={serviceIcon(product.category)} alt="" width="64" height="64" />
        <div>
          <h1>{product.name}</h1>
          <div className="badge-row">
            <Badge label={product.category} colorScheme="green" />
            {subscription && <Badge label={`Моя подписка: ${subscription.status}`} colorScheme={subscription.colorScheme} />}
          </div>
        </div>
      </div>
      <p>{product.description}</p>
      <RatingStars score={product.rating} reviewsCount={product.reviews} />
      <ul className="details">
        <li>Стоимость: {formatPrice(product.price)} / мес · {formatPrice(product.price * 12)} в год</li>
        {quantity > 0 && <li>Сейчас в корзине: {quantity}</li>}
      </ul>
      <div className="card-actions">
        <Button onClick={() => onAddToCart(product)}>Добавить в корзину</Button>
        <Button variant={isFavorite ? 'secondary' : 'outline'} onClick={() => onToggleFavorite(product)}>
          <Icon name="heart" filled={isFavorite} /> {isFavorite ? 'В избранном' : 'В избранное'}
        </Button>
        <Button variant="outline" onClick={onBack}>Назад</Button>
      </div>
    </article>
  );
}
ProductDetails.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number, name: PropTypes.string, category: PropTypes.string, price: PropTypes.number, rating: PropTypes.number,
    reviews: PropTypes.number, description: PropTypes.string,
    subscription: PropTypes.shape({ status: PropTypes.string, colorScheme: PropTypes.string }),
  }).isRequired,
  quantity: PropTypes.number.isRequired,
  isFavorite: PropTypes.bool.isRequired,
  onAddToCart: PropTypes.func.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
};
