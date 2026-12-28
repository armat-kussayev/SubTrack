import { useMemo } from 'react';
import PropTypes from 'prop-types';
import { average, formatPrice } from '../../utils/helpers.js';

// Сводка по найденным товарам. useMemo оправдан: компонент перерисовывается при каждом наборе символа в поиске,
// а список products при этом не меняется — пересчитывать средние значения каждый раз не нужно.
export default function ProductStats({ products }) {
  const { averagePrice, averageRating } = useMemo(
    () => ({
      averagePrice: Math.round(average(products.map((p) => p.price))),
      averageRating: average(products.map((p) => p.rating)),
    }),
    [products]
  );

  return (
    <div className="grid grid-3 product-stats">
      <div className="stat"><span>Найдено сервисов</span><strong>{products.length}</strong></div>
      <div className="stat"><span>Средняя цена</span><strong>{formatPrice(averagePrice)}</strong></div>
      <div className="stat"><span>Средний рейтинг</span><strong>{averageRating.toFixed(2)}</strong></div>
    </div>
  );
}
ProductStats.propTypes = { products: PropTypes.array.isRequired };
