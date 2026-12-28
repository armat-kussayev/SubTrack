import PropTypes from 'prop-types';
import ProductCard from './ProductCard.jsx';

// Только отображение списка: что показывать, считают родители
export default function ProductList({ products, cartItems, favoriteIds, onAddToCart, onToggleFavorite }) {
  return (
    <div className="grid grid-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          quantity={cartItems[product.id]?.qty || 0}
          isFavorite={favoriteIds.includes(product.id)}
          onAddToCart={onAddToCart}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
ProductList.propTypes = {
  products: PropTypes.array.isRequired,
  cartItems: PropTypes.object.isRequired,
  favoriteIds: PropTypes.arrayOf(PropTypes.number).isRequired,
  onAddToCart: PropTypes.func.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
};
