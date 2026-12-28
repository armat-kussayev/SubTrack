import PropTypes from 'prop-types';

export default function RatingStars({ score, reviewsCount }) {
  const filled = Math.round(score); // рейтинг может быть дробным (4.6) — рисуем ближайшее целое число звёзд
  return (
    <div className="rating" aria-label={`Оценка ${score} из 5`}>
      <span className="stars">{'★'.repeat(filled)}{'☆'.repeat(5 - filled)}</span>
      <small>{reviewsCount !== undefined ? `(${reviewsCount} отзывов)` : score}</small>
    </div>
  );
}
RatingStars.propTypes = { score: PropTypes.number.isRequired, reviewsCount: PropTypes.number };
