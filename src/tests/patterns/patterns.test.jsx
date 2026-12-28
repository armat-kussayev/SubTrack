import { useRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Tabs from '../../components/common/Tabs.jsx';
import Toggle from '../../components/common/Toggle.jsx';
import Accordion from '../../components/common/Accordion.jsx';
import DataLoader from '../../components/common/DataLoader.jsx';
import withLoading from '../../components/common/withLoading.jsx';
import Modal from '../../components/common/Modal.jsx';
import Card from '../../components/common/Card.jsx';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';
import Layout from '../../components/layout/Layout.jsx';
import CustomInput from '../../components/forms/CustomInput.jsx';
import SearchInput from '../../components/common/SearchInput.jsx';

describe('Tabs (Compound Component)', () => {
  function renderTabs() {
    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Tab>Профиль</Tabs.Tab>
          <Tabs.Tab>Настройки</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel>Содержимое профиля</Tabs.Panel>
        <Tabs.Panel>Содержимое настроек</Tabs.Panel>
      </Tabs>
    );
  }

  it('по умолчанию открыта первая вкладка', () => {
    renderTabs();
    expect(screen.getByText('Содержимое профиля')).toBeInTheDocument();
    expect(screen.queryByText('Содержимое настроек')).not.toBeInTheDocument();
  });

  it('клик по вкладке показывает соответствующую панель', async () => {
    const user = userEvent.setup();
    renderTabs();

    await user.click(screen.getByRole('tab', { name: 'Настройки' }));

    expect(screen.getByText('Содержимое настроек')).toBeInTheDocument();
    expect(screen.queryByText('Содержимое профиля')).not.toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Настройки' })).toHaveAttribute('aria-selected', 'true');
  });
});

describe('Toggle (Compound Component)', () => {
  it('кнопка показывает и скрывает содержимое', async () => {
    const user = userEvent.setup();
    render(
      <Toggle>
        <Toggle.Button />
        <Toggle.Content>Дополнительная информация</Toggle.Content>
      </Toggle>
    );
    expect(screen.queryByText('Дополнительная информация')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button'));
    expect(screen.getByText('Дополнительная информация')).toBeInTheDocument();

    await user.click(screen.getByRole('button'));
    expect(screen.queryByText('Дополнительная информация')).not.toBeInTheDocument();
  });
});

describe('Accordion (Compound Component + Context)', () => {
  const renderAccordion = (props) =>
    render(
      <Accordion {...props}>
        <Accordion.Item>
          <Accordion.Title>Что такое React?</Accordion.Title>
          <Accordion.Content>Библиотека для интерфейсов</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item>
          <Accordion.Title>Что такое компоненты?</Accordion.Title>
          <Accordion.Content>Переиспользуемые элементы UI</Accordion.Content>
        </Accordion.Item>
      </Accordion>
    );

  it('режим «один открытый»: открытие второго пункта закрывает первый', async () => {
    const user = userEvent.setup();
    renderAccordion();

    await user.click(screen.getByRole('button', { name: /Что такое React/ }));
    expect(screen.getByText('Библиотека для интерфейсов')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Что такое компоненты/ }));
    expect(screen.getByText('Переиспользуемые элементы UI')).toBeInTheDocument();
    expect(screen.queryByText('Библиотека для интерфейсов')).not.toBeInTheDocument();
  });

  it('режим multiple: можно открыть несколько пунктов одновременно', async () => {
    const user = userEvent.setup();
    renderAccordion({ multiple: true });

    await user.click(screen.getByRole('button', { name: /Что такое React/ }));
    await user.click(screen.getByRole('button', { name: /Что такое компоненты/ }));

    expect(screen.getByText('Библиотека для интерфейсов')).toBeInTheDocument();
    expect(screen.getByText('Переиспользуемые элементы UI')).toBeInTheDocument();
  });

  it('повторный клик закрывает пункт', async () => {
    const user = userEvent.setup();
    renderAccordion();
    const title = screen.getByRole('button', { name: /Что такое React/ });

    await user.click(title);
    await user.click(title);

    expect(screen.queryByText('Библиотека для интерфейсов')).not.toBeInTheDocument();
  });
});

describe('DataLoader (Render Props)', () => {
  it('показывает loading, затем данные', async () => {
    const loadData = vi.fn().mockResolvedValue(['Netflix', 'Spotify']);
    render(
      <DataLoader loadData={loadData}>
        {(data, loading, error) => (loading ? <p>Идёт загрузка</p> : error ? <p>{error}</p> : <p>{data.join(', ')}</p>)}
      </DataLoader>
    );

    expect(screen.getByText('Идёт загрузка')).toBeInTheDocument();
    expect(await screen.findByText('Netflix, Spotify')).toBeInTheDocument();
  });

  it('показывает ошибку, если загрузка не удалась', async () => {
    const loadData = vi.fn().mockRejectedValue(new Error('Сломалось'));
    render(
      <DataLoader loadData={loadData}>
        {(data, loading, error) => (loading ? <p>Идёт загрузка</p> : error ? <p>{error}</p> : <p>данные</p>)}
      </DataLoader>
    );

    expect(await screen.findByText('Сломалось')).toBeInTheDocument();
  });
});

describe('withLoading (HOC)', () => {
  const List = ({ items, title }) => (
    <div>
      <h4>{title}</h4>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  );
  const ListWithLoading = withLoading(List);

  it('пока идёт загрузка, показывает «Loading...»', () => {
    render(<ListWithLoading isLoading items={['a']} title="Список" />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(screen.queryByText('Список')).not.toBeInTheDocument();
  });

  it('после загрузки показывает исходный компонент, и он получает свои props', () => {
    render(<ListWithLoading isLoading={false} items={['Netflix', 'Spotify']} title="Сервисы" />);
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    expect(screen.getByText('Сервисы')).toBeInTheDocument();
    expect(screen.getByText('Spotify')).toBeInTheDocument();
  });
});

describe('Modal, Card, Button, Layout', () => {
  it('Modal: показывает произвольное содержимое, закрывается по кнопке и по Escape', async () => {
    const user = userEvent.setup();
    function Demo() {
      const [open, setOpen] = useState(true);
      return (
        <Modal isOpen={open} onClose={() => setOpen(false)}>
          <h2>Delete product?</h2>
          <p>Are you sure?</p>
        </Modal>
      );
    }
    render(<Demo />);
    expect(screen.getByText('Delete product?')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByText('Delete product?')).not.toBeInTheDocument();
  });

  it('Modal закрыт, когда isOpen=false', () => {
    render(<Modal isOpen={false} onClose={() => {}}><p>Скрыто</p></Modal>);
    expect(screen.queryByText('Скрыто')).not.toBeInTheDocument();
  });

  it('Card: показывает children, title и размер', () => {
    render(<Card title="Product" size="large"><p>Description</p></Card>);
    expect(screen.getByRole('heading', { name: 'Product' })).toBeInTheDocument();
    expect(screen.getByText('Description')).toBeInTheDocument();
    expect(screen.getByRole('article')).toHaveClass('card-large');
  });

  it('Button: variant, disabled и onClick', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <>
        <Button variant="danger" onClick={onClick}>Удалить</Button>
        <Button disabled onClick={onClick}>Недоступно</Button>
      </>
    );

    expect(screen.getByRole('button', { name: 'Удалить' })).toHaveClass('btn-danger');
    await user.click(screen.getByRole('button', { name: 'Удалить' }));
    await user.click(screen.getByRole('button', { name: 'Недоступно' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('Layout: раскладывает header, sidebar, children и footer по местам', () => {
    render(<Layout header={<p>Шапка</p>} sidebar={<p>Меню</p>} footer={<p>Подвал</p>}><p>Контент</p></Layout>);
    ['Шапка', 'Меню', 'Контент', 'Подвал'].forEach((text) => expect(screen.getByText(text)).toBeInTheDocument());
  });
});

describe('Input: controlled / uncontrolled, forwardRef, useImperativeHandle', () => {
  it('controlled: значение хранит родитель, onChange получает строку', async () => {
    const user = userEvent.setup();
    function Demo() {
      const [name, setName] = useState('');
      return (
        <>
          <Input label="Имя" value={name} onChange={setName} />
          <p>Привет, {name}</p>
        </>
      );
    }
    render(<Demo />);

    await user.type(screen.getByLabelText('Имя'), 'Armat');

    expect(screen.getByLabelText('Имя')).toHaveValue('Armat');
    expect(screen.getByText('Привет, Armat')).toBeInTheDocument();
  });

  it('uncontrolled: defaultValue показывается и значение можно менять без state', async () => {
    const user = userEvent.setup();
    render(<Input label="Имя" defaultValue="John" />);
    expect(screen.getByLabelText('Имя')).toHaveValue('John');

    await user.type(screen.getByLabelText('Имя'), '!');
    expect(screen.getByLabelText('Имя')).toHaveValue('John!');
  });

  it('SearchInput (forwardRef): родитель получает настоящий DOM-элемент и может поставить фокус', async () => {
    const user = userEvent.setup();
    function Demo() {
      const ref = useRef(null);
      return (
        <>
          <SearchInput ref={ref} />
          <button onClick={() => ref.current.focus()}>Focus search</button>
        </>
      );
    }
    render(<Demo />);

    await user.click(screen.getByRole('button', { name: 'Focus search' }));

    expect(screen.getByRole('searchbox')).toHaveFocus();
  });

  it('CustomInput (useImperativeHandle): focus, clear и getValue', async () => {
    const user = userEvent.setup();
    function Demo() {
      const ref = useRef(null);
      const [value, setValue] = useState('');
      return (
        <>
          <CustomInput ref={ref} placeholder="Текст" />
          <button onClick={() => ref.current.focus()}>Focus</button>
          <button onClick={() => ref.current.clear()}>Clear</button>
          <button onClick={() => setValue(ref.current.getValue())}>Get value</button>
          <p>Значение: {value}</p>
        </>
      );
    }
    render(<Demo />);

    await user.click(screen.getByRole('button', { name: 'Focus' }));
    expect(screen.getByPlaceholderText('Текст')).toHaveFocus();

    await user.type(screen.getByPlaceholderText('Текст'), 'abc');
    await user.click(screen.getByRole('button', { name: 'Get value' }));
    expect(screen.getByText('Значение: abc')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getByPlaceholderText('Текст')).toHaveValue('');
  });
});
