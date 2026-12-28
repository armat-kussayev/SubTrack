import PropTypes from 'prop-types';

// HW9: отдельный счётчик с кнопками + и -. Его состояние живёт в родителе:
// так видно, что изменение родительского state перерисовывает дочерние компоненты.
export default function Counter({ label, value, onChange, min = 1, max = 10 }) {
  return (
    <div className="counter">
      <span>{label}</span>
      <button className="btn btn-outline" onClick={() => onChange(Math.max(min, value - 1))} aria-label="Уменьшить">-</button>
      <strong>{value}</strong>
      <button className="btn btn-outline" onClick={() => onChange(Math.min(max, value + 1))} aria-label="Увеличить">+</button>
    </div>
  );
}
Counter.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  min: PropTypes.number,
  max: PropTypes.number,
};
