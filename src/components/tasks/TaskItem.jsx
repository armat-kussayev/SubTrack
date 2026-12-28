import PropTypes from 'prop-types';
import Button from '../common/Button.jsx';

// HW11: одна задача — чекбокс «выполнено», название и кнопка «Удалить»
export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={task.completed ? 'task-item task-done' : 'task-item'}>
      <label>
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
        <span>{task.text}</span>
      </label>
      <Button variant="outline" onClick={() => onDelete(task.id)}>Удалить</Button>
    </li>
  );
}
TaskItem.propTypes = {
  task: PropTypes.shape({ id: PropTypes.number.isRequired, text: PropTypes.string.isRequired, completed: PropTypes.bool.isRequired }).isRequired,
  onToggle: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
