import PropTypes from 'prop-types';
import Counter from '../common/Counter.jsx';
import Button from '../common/Button.jsx';
import { formatPrice } from '../../utils/helpers.js';

export default function CartItem({ item, onChangeQuantity, onRemove }) {
  return (
    <li className="cart-row">
      <div className="cart-info">
        <strong>{item.name}</strong>
        <span className="muted">{item.category} · {formatPrice(item.price)} / мес</span>
      </div>
      <Counter label="Мест:" value={item.qty} onChange={(qty) => onChangeQuantity(item.id, qty)} />
      <strong className="cart-sum">{formatPrice(item.price * item.qty)}</strong>
      <Button variant="outline" onClick={() => onRemove(item.id)}>Удалить</Button>
    </li>
  );
}
CartItem.propTypes = {
  item: PropTypes.shape({ id: PropTypes.number, name: PropTypes.string, category: PropTypes.string, price: PropTypes.number, qty: PropTypes.number }).isRequired,
  onChangeQuantity: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};
