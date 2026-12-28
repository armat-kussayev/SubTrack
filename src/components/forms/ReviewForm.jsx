import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '../common/Button.jsx';

// Controlled form + валидация + статус отправки (Module 7 из чеклиста)
export default function ReviewForm({ onSubmit }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | success

  function handleSubmit(e) {
    e.preventDefault(); // без этого страница перезагрузится и состояние React слетит

    if (text.trim().length < 10) {
      setError('Отзыв должен быть не короче 10 символов.');
      return;
    }

    setError('');
    setStatus('sending');
    setTimeout(() => {
      onSubmit(text.trim());
      setText('');
      setStatus('success');
    }, 500); // имитация отправки на сервер
  }

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <textarea
        value={text}
        onChange={(e) => { setText(e.target.value); if (error) setError(''); }}
        placeholder="Поделитесь впечатлением об этом сервисе..."
        rows={3}
      />
      {error && <p className="field-error">{error}</p>}
      {status === 'success' && <p className="field-success">Спасибо, отзыв добавлен!</p>}
      <Button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Отправка...' : 'Оставить отзыв'}
      </Button>
    </form>
  );
}
ReviewForm.propTypes = { onSubmit: PropTypes.func.isRequired };
