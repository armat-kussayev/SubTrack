import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TaskFilter from '../../components/tasks/TaskFilter.jsx';

describe('TaskFilter', () => {
  it('показывает кнопки All, Active и Completed', () => {
    render(<TaskFilter current="All" onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Active' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Completed' })).toBeInTheDocument();
  });

  it('помечает выбранный фильтр как нажатый', () => {
    render(<TaskFilter current="Active" onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Active' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('вызывает onChange с названием выбранного фильтра', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TaskFilter current="All" onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: 'Completed' }));

    expect(onChange).toHaveBeenCalledWith('Completed');
  });
});
