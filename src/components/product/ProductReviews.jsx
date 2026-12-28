import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ReviewForm from '../forms/ReviewForm.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

// Отзывы о сервисе. Писать отзыв могут только авторизованные (защищена секция, а не вся страница).
// Состояние отзывов локальное: в учебном проекте нет сервера, куда их можно сохранить.
export default function ProductReviews() {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();
  const [reviews, setReviews] = useState([]);

  return (
    <section className="reviews">
      <h3>Отзывы</h3>
      {reviews.map((review, index) => (
        <p key={index} className="local-review"><strong>@{review.author}</strong>: {review.text}</p>
      ))}

      {isAuthenticated ? (
        <ReviewForm onSubmit={(text) => setReviews((prev) => [...prev, { author: user.username, text }])} />
      ) : (
        <p className="muted">
          <Link to="/login" state={{ from: location }} className="text-link">Войдите</Link>, чтобы оставить отзыв.
        </p>
      )}
    </section>
  );
}
