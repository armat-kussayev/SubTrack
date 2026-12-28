import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Container from '../../components/common/Container.jsx';
import HeroSection from '../../components/home/HeroSection.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import Icon from '../../components/common/Icon.jsx';
import TestimonialCard from '../../components/home/TestimonialCard.jsx';
import HomeBlock from '../../components/home/HomeBlock.jsx';
import Button from '../../components/common/Button.jsx';
import { testimonials } from '../../data/siteData.js';
import { USERS_URL } from '../../services/api.js';
import { readStorage } from '../../utils/storage.js';
import { formatPrice, summarizeOrders } from '../../utils/helpers.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useServices } from '../../context/ServicesContext.jsx';
import useFetch from '../../hooks/useFetch.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

export default function HomePage() {
  const navigate = useNavigate();
  const { totalCount, totalPrice, addToCart, orders } = useCart();
  const { services, loading: servicesLoading } = useServices();

  useDocumentTitle('Главная');

  const { monthly, yearly } = summarizeOrders(orders);

  // Сервисы: три лучших по рейтингу (данные из API каталога)
  const topServices = useMemo(() => [...services].sort((a, b) => b.rating - a.rating).slice(0, 3), [services]);

  // Задачи: активные задачи из localStorage (их сохраняет страница «Задачи»)
  const owner = useAuth()?.user?.email.toLowerCase();
  const activeTasks = useMemo(() => readStorage(`subtrack-tasks:${owner}`, []).filter((t) => !t.completed), [owner]);

  // Сообщество: первые три участника из API (тот же useFetch, что и на странице «Сообщество»)
  const { data: users, loading: usersLoading, error: usersError } = useFetch(USERS_URL);

  return (
    <Container>
      <HeroSection
        heading="Все ваши подписки в одном месте"
        subheading="Подбирайте сервисы, оформляйте подписки и следите за расходами."
        buttonText="Перейти в сервисы"
        onButtonClick={() => navigate('/products')} // переход по коду
      />

      <SectionHeader title="Коротко о разделах" subtitle="Кусочек каждого раздела — перейдите, чтобы открыть полностью" />
      <div className="grid grid-2">
        <HomeBlock title={<><Icon name="bag" /> Корзина</>} to="/cart" linkText="Открыть корзину →">
          {totalCount === 0 ? (
            <p className="muted">Корзина пуста. Выберите сервисы в каталоге — они появятся здесь.</p>
          ) : (
            <>
              <p>Позиций в корзине: <strong>{totalCount}</strong></p>
              <p>Итого: <strong>{formatPrice(totalPrice)} / мес</strong></p>
            </>
          )}
        </HomeBlock>

        <HomeBlock title={<><Icon name="star" /> Популярные сервисы</>} to="/products" linkText="Весь каталог →">
          {servicesLoading && <p className="muted">Загрузка...</p>}
          {topServices.map((p) => (
            <div key={p.id} className="home-row">
              <span>{p.name} <small className="muted">· рейтинг {p.rating} · {formatPrice(p.price)}</small></span>
              <Button variant="outline" onClick={() => addToCart(p)}>В корзину</Button>
            </div>
          ))}
        </HomeBlock>

        <HomeBlock title={<><Icon name="check" /> Задачи</>} to="/tasks" linkText="Все задачи →">
          {activeTasks.length === 0 ? (
            <p className="muted">Активных задач нет. Добавьте напоминание, например «отменить пробный период».</p>
          ) : (
            <>
              <p>Активных задач: <strong>{activeTasks.length}</strong></p>
              <ul className="home-list">
                {activeTasks.slice(0, 3).map((t) => <li key={t.id}>{t.text}</li>)}
              </ul>
            </>
          )}
        </HomeBlock>

        <HomeBlock title={<><Icon name="users" /> Сообщество</>} to="/users" linkText="Участники →">
          {usersLoading && <p className="muted">Загрузка...</p>}
          {usersError && <p className="muted">Не удалось загрузить участников.</p>}
          {users && users.slice(0, 3).map((u) => (
            <Link key={u.id} to={`/users/${u.id}`} className="home-row">
              <span>{u.name}</span>
              <small className="muted">{u.company.name}</small>
            </Link>
          ))}
        </HomeBlock>

        <HomeBlock title={<><Icon name="chart" /> Аналитика</>} to="/analytics" linkText="Подробнее →">
          {orders.length === 0 ? (
            <p className="muted">Аналитика начнётся после первой покупки.</p>
          ) : (
            <p>В месяц: <strong>{formatPrice(monthly)}</strong>, за год: <strong>{formatPrice(yearly)}</strong></p>
          )}
        </HomeBlock>
      </div>

      <SectionHeader title="Отзывы пользователей" subtitle="Что говорят о SubTrack" align="center" />
      <div className="grid grid-3">
        {testimonials.map((t) => (
          <TestimonialCard key={t.id} authorName={t.authorName} authorRole={t.authorRole} avatar={t.avatar} text={t.text} date={t.date} />
        ))}
      </div>
    </Container>
  );
}
