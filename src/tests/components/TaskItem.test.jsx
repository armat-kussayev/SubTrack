import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TaskItem from '../../components/tasks/TaskItem.jsx';
import TasksPage from '../../pages/Tasks/TasksPage.jsx';

const task = { id: 7, text: 'Отменить пробный период', completed: false };

function renderItem(props = {}) {
  const handlers = { onToggle: vi.fn(), onDelete: vi.fn() };
  render(
    <ul>
      <TaskItem task={task} {...handlers} {...props} />
    </ul>
  );
  return handlers;
}

describe('TaskItem', () => {
  it('отображает название задачи', () => {
    renderItem();
    expect(screen.getByText('Отменить пробный период')).toBeInTheDocument();
  });

  it('кнопка «Удалить» вызывает onDelete с id задачи', async () => {
    const user = userEvent.setup();
    const { onDelete } = renderItem();

    await user.click(screen.getByRole('button', { name: 'Удалить' }));

    expect(onDelete).toHaveBeenCalledWith(7);
  });

  it('клик по чекбоксу вызывает onToggle с id задачи', async () => {
    const user = userEvent.setup();
    const { onToggle } = renderItem();

    await user.click(screen.getByRole('checkbox'));

    expect(onToggle).toHaveBeenCalledWith(7);
  });

  it('выполненная задача отображается с отмеченным чекбоксом', () => {
    renderItem({ task: { ...task, completed: true } });
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('в приложении: после клика по «Удалить» задача исчезает, после клика по чекбоксу — становится выполненной', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);
    await user.type(screen.getByPlaceholderText(/Например/i), 'Задача для проверки');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));

    const checkbox = screen.getByRole('checkbox', { name: 'Задача для проверки' });
    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    await user.click(screen.getByRole('button', { name: 'Удалить' }));
    expect(screen.queryByText('Задача для проверки')).not.toBeInTheDocument();
  });
});
