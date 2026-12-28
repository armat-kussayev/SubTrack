import PropTypes from 'prop-types';
import TaskItem from './TaskItem.jsx';
import EmptyState from '../common/EmptyState.jsx';

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) return <EmptyState message="Задач пока нет" />;

  return (
    <ul className="task-list">
      {tasks.map((task) => <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />)}
    </ul>
  );
}
TaskList.propTypes = { tasks: PropTypes.array.isRequired, onToggle: PropTypes.func.isRequired, onDelete: PropTypes.func.isRequired };
