import { useState } from 'react';
import PropTypes from 'prop-types';
import Input from '../common/Input.jsx';
import Button from '../common/Button.jsx';

// Форма добавления задачи
export default function TaskForm({ onAdd }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = text.trim();

    // пустую задачу (или из одних пробелов) добавить нельзя
    if (trimmed === '') {
      setError('Введите название задачи');
      return;
    }

    onAdd(trimmed);
    setText('');   // после успешного добавления поле очищается
    setError('');
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <Input
        aria-label="Новая задача"
        placeholder="Например: отменить пробный период Spotify"
        value={text}
        error={error}
        onChange={(value) => { setText(value); if (error) setError(''); }}
      />
      <Button type="submit">Добавить</Button>
    </form>
  );
}
TaskForm.propTypes = { onAdd: PropTypes.func.isRequired };
