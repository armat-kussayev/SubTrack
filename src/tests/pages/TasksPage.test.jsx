import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import TasksPage from '../../pages/Tasks/TasksPage.jsx';

async function addTask(user, text) {
  await user.type(screen.getByPlaceholderText(/Например/i), text);
  await user.click(screen.getByRole('button', { name: 'Добавить' }));
}

describe('TasksPage (Task Manager)', () => {
  it('когда задач нет, показывает «Задач пока нет»', () => {
    render(<TasksPage />);
    expect(screen.getByText('Задач пока нет')).toBeInTheDocument();
  });

  it('фильтры All / Active / Completed работают на нескольких задачах', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);

    await addTask(user, 'Задача один');
    await addTask(user, 'Задача два');
    await addTask(user, 'Задача три');
    await user.click(screen.getByRole('checkbox', { name: 'Задача два' })); // одна выполнена

    // All — все три
    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(screen.getByText('Задача один')).toBeInTheDocument();
    expect(screen.getByText('Задача два')).toBeInTheDocument();
    expect(screen.getByText('Задача три')).toBeInTheDocument();

    // Active — только невыполненные
    await user.click(screen.getByRole('button', { name: 'Active' }));
    expect(screen.getByText('Задача один')).toBeInTheDocument();
    expect(screen.getByText('Задача три')).toBeInTheDocument();
    expect(screen.queryByText('Задача два')).not.toBeInTheDocument();

    // Completed — только выполненная
    await user.click(screen.getByRole('button', { name: 'Completed' }));
    expect(screen.getByText('Задача два')).toBeInTheDocument();
    expect(screen.queryByText('Задача один')).not.toBeInTheDocument();
    expect(screen.queryByText('Задача три')).not.toBeInTheDocument();
  });

  it('счётчик показывает количество активных задач', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);

    await addTask(user, 'Первая');
    await addTask(user, 'Вторая');
    expect(screen.getByText('Осталось активных: 2')).toBeInTheDocument();

    await user.click(screen.getByRole('checkbox', { name: 'Первая' }));
    expect(screen.getByText('Осталось активных: 1')).toBeInTheDocument();
  });

  it('пустая задача не попадает в список', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);

    await user.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(screen.getByText('Задач пока нет')).toBeInTheDocument();
  });

  // Дополнительное задание: полный пользовательский сценарий
  it('полный сценарий: добавление → выполнение → фильтрация → удаление', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);

    await addTask(user, 'Learn React Testing');
    expect(screen.getByText('Learn React Testing')).toBeInTheDocument();

    await user.click(screen.getByRole('checkbox', { name: 'Learn React Testing' }));

    await user.click(screen.getByRole('button', { name: 'Completed' }));
    expect(screen.getByText('Learn React Testing')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Удалить' }));
    expect(screen.queryByText('Learn React Testing')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(screen.getByText('Задач пока нет')).toBeInTheDocument();
  });
});
