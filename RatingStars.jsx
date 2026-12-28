import PropTypes from 'prop-types';
import CartItem from './CartItem.jsx';

export default function CartList({ items, onChangeQuantity, onRemove }) {
  return (
    <ul className="cart-list">
      {items.map((item) => <CartItem key={item.id} item={item} onChangeQuantity={onChangeQuantity} onRemove={onRemove} />)}
    </ul>
  );
}
CartList.propTypes = { items: PropTypes.array.isRequired, onChangeQuantity: PropTypes.func.isRequired, onRemove: PropTypes.func.isRequired };
