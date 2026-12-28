import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TaskForm from '../../components/tasks/TaskForm.jsx';
import TasksPage from '../../pages/Tasks/TasksPage.jsx';

describe('TaskForm', () => {
  it('показывает поле ввода', () => {
    render(<TaskForm onAdd={vi.fn()} />);
    expect(screen.getByPlaceholderText(/Например/i)).toBeInTheDocument();
  });

  it('показывает кнопку «Добавить»', () => {
    render(<TaskForm onAdd={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Добавить' })).toBeInTheDocument();
  });

  it('вызывает onAdd с текстом, который ввёл пользователь', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TaskForm onAdd={onAdd} />);

    await user.type(screen.getByPlaceholderText(/Например/i), 'Отменить Netflix');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith('Отменить Netflix');
  });

  it('пользовательский сценарий: ввёл текст, нажал «Добавить» — задача появилась в списке', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);

    await user.type(screen.getByPlaceholderText(/Например/i), 'Проверить списание Google One');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(screen.getByText('Проверить списание Google One')).toBeInTheDocument();
  });

  it('не даёт добавить пустую задачу (и задачу из одних пробелов)', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TaskForm onAdd={onAdd} />);

    await user.click(screen.getByRole('button', { name: 'Добавить' }));
    expect(onAdd).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent('Введите название задачи');

    await user.type(screen.getByPlaceholderText(/Например/i), '   ');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));
    expect(onAdd).not.toHaveBeenCalled();
  });

  it('очищает поле ввода после успешного добавления', async () => {
    const user = userEvent.setup();
    render(<TaskForm onAdd={vi.fn()} />);
    const input = screen.getByPlaceholderText(/Например/i);

    await user.type(input, 'Сменить тариф Spotify');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(input).toHaveValue('');
  });
});
