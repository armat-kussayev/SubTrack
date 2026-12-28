import { useState } from 'react';
import Container from '../../components/common/Container.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import Card from '../../components/common/Card.jsx';
import Button from '../../components/common/Button.jsx';
import Modal from '../../components/common/Modal.jsx';
import Tabs from '../../components/common/Tabs.jsx';
import Toggle from '../../components/common/Toggle.jsx';
import Accordion from '../../components/common/Accordion.jsx';
import DataLoader from '../../components/common/DataLoader.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import withLoading from '../../components/common/withLoading.jsx';
import Layout from '../../components/layout/Layout.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { getProducts } from '../../services/api.js';
import { formatPrice } from '../../utils/helpers.js';

// Обычный компонент списка: ничего не знает про загрузку
function ServiceNames({ products, title }) {
  return (
    <div>
      <strong>{title}</strong>
      <ul className="details">
        {products.slice(0, 5).map((p) => <li key={p.id}>{p.name} — {formatPrice(p.price)}</li>)}
      </ul>
    </div>
  );
}
// HOC: тот же компонент + «Loading...» на время загрузки. Его props (products, title) проходят без изменений.
const ServiceNamesWithLoading = withLoading(ServiceNames);

// loadData объявлена вне компонента — у DataLoader она должна быть стабильной
const loadServices = () => getProducts();

// UI-кит SubTrack: все универсальные компоненты и паттерны, на которых построен сайт
export default function PatternsPage() {
  useDocumentTitle('UI-кит');
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Container>
      <SectionHeader title="UI-кит" subtitle="Универсальные компоненты и паттерны, из которых собран SubTrack" />

      <h3>Card и Button</h3>
      <div className="grid grid-3">
        <Card title="Малая карточка" size="small"><p>Card не знает, что внутри, — содержимое приходит через children.</p></Card>
        <Card title="Средняя карточка"><p>Дополнительные props: title и size.</p></Card>
        <Card title="Кнопки: variant, disabled, onClick">
          <div className="card-actions">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Card>
      </div>

      <h3>Modal</h3>
      <Button variant="danger" onClick={() => setIsModalOpen(true)}>Удалить подписку</Button>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Удалить подписку?">
        <h3>Удалить подписку?</h3>
        <p>Вы уверены? Это действие нельзя отменить.</p>
        <Button variant="danger" onClick={() => setIsModalOpen(false)}>Да, удалить</Button>
      </Modal>

      <h3>Layout (композиция)</h3>
      <Layout
        header={<div className="layout-demo-part">Header</div>}
        sidebar={<div className="layout-demo-part">Sidebar</div>}
        footer={<div className="layout-demo-part">Footer</div>}
      >
        <div className="layout-demo-part">Основное содержимое (children)</div>
      </Layout>

      <h3>Tabs (Compound Component + Context)</h3>
      <Tabs>
        <Tabs.List>
          <Tabs.Tab>Профиль</Tabs.Tab>
          <Tabs.Tab>Настройки</Tabs.Tab>
          <Tabs.Tab>Заказы</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel>Содержимое вкладки «Профиль»</Tabs.Panel>
        <Tabs.Panel>Содержимое вкладки «Настройки»</Tabs.Panel>
        <Tabs.Panel>Содержимое вкладки «Заказы»</Tabs.Panel>
      </Tabs>

      <h3>Toggle (Compound Component)</h3>
      <Toggle>
        <Toggle.Button />
        <Toggle.Content>Дополнительная информация: тариф можно сменить или отменить в любой момент.</Toggle.Content>
      </Toggle>

      <h3>DataLoader (Render Props) и withLoading (HOC)</h3>
      <DataLoader loadData={loadServices}>
        {(data, loading, error) => {
          if (error) return <ErrorMessage message={error} />;
          return <ServiceNamesWithLoading isLoading={loading} products={data ?? []} title="Популярные сервисы из каталога" />;
        }}
      </DataLoader>

      <h3>Accordion: один открытый пункт</h3>
      <Accordion>
        <Accordion.Item>
          <Accordion.Title>Что такое SubTrack?</Accordion.Title>
          <Accordion.Content>Сервис, который собирает все подписки в одном месте и считает расходы по ним.</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item>
          <Accordion.Title>Как добавить сервис в корзину?</Accordion.Title>
          <Accordion.Content>Откройте каталог сервисов и нажмите «В корзину» на нужной карточке.</Accordion.Content>
        </Accordion.Item>
      </Accordion>

      <h3>Accordion: несколько открытых пунктов</h3>
      <Accordion multiple>
        <Accordion.Item>
          <Accordion.Title>Можно ли отменить подписку?</Accordion.Title>
          <Accordion.Content>Да, добавьте задачу-напоминание в разделе «Задачи».</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item>
          <Accordion.Title>Где смотреть расходы?</Accordion.Title>
          <Accordion.Content>В разделах «Календарь» и «Аналитика».</Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </Container>
  );
}
