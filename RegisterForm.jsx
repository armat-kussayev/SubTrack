import { useRef, useState } from 'react';
import Container from '../../components/common/Container.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import TaskForm from '../../components/tasks/TaskForm.jsx';
import TaskList from '../../components/tasks/TaskList.jsx';
import TaskFilter from '../../components/tasks/TaskFilter.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import useLocalStorage from '../../hooks/useLocalStorage.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

// Задачи по подпискам: хранит список и фильтр, собирает компоненты
export default function TasksPage() {
  const owner = useAuth()?.user?.email.toLowerCase();
  const [tasks, setTasks] = useLocalStorage(`subtrack-tasks:${owner}`, []); // задачи сохраняются в localStorage — их видит и главная
  const [filter, setFilter] = useState('All');
  const nextId = useRef(null); // простой генератор id (продолжает нумерацию после сохранённых задач)
  if (nextId.current === null) nextId.current = Math.max(0, ...tasks.map((t) => t.id)) + 1;

  useDocumentTitle('Задачи');

  function addTask(text) {
    setTasks((prev) => [...prev, { id: nextId.current++, text, completed: false }]);
  }
  function toggleTask(id) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }
  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const visibleTasks = tasks.filter((t) => {
    if (filter === 'Active') return !t.completed;
    if (filter === 'Completed') return t.completed;
    return true;
  });
  const activeCount = tasks.filter((t) => !t.completed).length;

  return (
    <Container maxWidth={640}>
      <SectionHeader title="Задачи по подпискам" subtitle="Напоминания: отменить пробный период, сменить тариф, проверить списание" />
      <TaskForm onAdd={addTask} />
      <TaskFilter current={filter} onChange={setFilter} />
      <TaskList tasks={visibleTasks} onToggle={toggleTask} onDelete={deleteTask} />
      <p className="muted">Осталось активных: {activeCount}</p>
    </Container>
  );
}
