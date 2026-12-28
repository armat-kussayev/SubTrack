import { useMemo, useState } from 'react';
import Container from '../../components/common/Container.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import CategoryFilter from '../../components/common/CategoryFilter.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { categories } from '../../data/siteData.js';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { formatPrice, sumPrices, summarizeOrders } from '../../utils/helpers.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

export default function AnalyticsPage() {
  const { orders } = useCart(); // считаем только по оформленным заказам
  const { list: subscriptions, monthly: totalMonthly, yearly } = useMemo(() => summarizeOrders(orders), [orders]);
  const [activeCategory, setActiveCategory] = useState('Все');
  const [cancelledIds, setCancelledIds] = useState([]); // "что если отменю" — выбранные к отмене

  useDocumentTitle('Аналитика');

  // Разбивка расходов по категориям — то, чего не хватало в сухих цифрах на главной
  const byCategory = useMemo(() => {
    return categories
      .filter((c) => c !== 'Все')
      .map((cat) => ({
        category: cat,
        total: sumPrices(subscriptions.filter((s) => s.category === cat)),
      }));
  }, [subscriptions]);

  const categoryTotal = activeCategory === 'Все' ? totalMonthly : byCategory.find((c) => c.category === activeCategory)?.total || 0;

  function toggleCancelled(id) {
    setCancelledIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const savedAmount = sumPrices(subscriptions.filter((s) => cancelledIds.includes(s.id)));
  const newTotal = totalMonthly - savedAmount;

  return (
    <Container maxWidth={640}>
      <SectionHeader title="Аналитика" subtitle="Сколько уходит на подписки — с разбивкой по категориям" />

      {subscriptions.length === 0 ? (
        <EmptyState message="Аналитика начнётся после первой покупки">
          <Link to="/products" className="btn btn-primary">Выбрать подписку</Link>
        </EmptyState>
      ) : (
      <>
      <div className="analytics-summary">
        <span className="muted">Расходы в месяц</span>
        <strong className="analytics-big">{formatPrice(totalMonthly)}/мес</strong>
        <span className="muted">{formatPrice(yearly)} в год. Активных подписок: {subscriptions.length}. Заказов: {orders.length}</span>
      </div>

      <h3>По категориям</h3>
      <CategoryFilter categories={categories} activeCategory={activeCategory} onSelect={setActiveCategory} />
      <div className="analytics-category-list">
        {(activeCategory === 'Все' ? byCategory : byCategory.filter((c) => c.category === activeCategory)).map((c) => (
          <div key={c.category} className="analytics-category-row">
            <span>{c.category}</span>
            <strong>{formatPrice(c.total)}/мес ({Math.round((c.total / totalMonthly) * 100)}%)</strong>
          </div>
        ))}
        {activeCategory === 'Все' && (
          <div className="analytics-category-row total">
            <span>Итого</span>
            <strong>{formatPrice(categoryTotal)}/мес</strong>
          </div>
        )}
      </div>

      <h3>Что если отменю?</h3>
      <p className="muted">Отметьте подписки — увидите новый месячный итог.</p>
      <div className="whatif-list">
        {subscriptions.map((s) => (
          <label key={s.id} className="whatif-row">
            <input type="checkbox" checked={cancelledIds.includes(s.id)} onChange={() => toggleCancelled(s.id)} />
            <span>{s.name}</span>
            <strong>{formatPrice(s.price)}</strong>
          </label>
        ))}
      </div>

      <div className="whatif-result">
        <span>Новый месячный итог</span>
        <strong>{formatPrice(newTotal)}</strong>
        {savedAmount > 0 && <span className="whatif-saved">экономия {formatPrice(savedAmount)}/мес</span>}
      </div>
      </>
      )}
    </Container>
  );
}
