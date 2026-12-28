// Loading state: скелетон вместо пустого текста, пока карточки ещё грузятся
export default function CardSkeleton() {
  return (
    <div className="card skeleton">
      <div className="skeleton-line skeleton-title" />
      <div className="skeleton-line" />
      <div className="skeleton-line skeleton-short" />
    </div>
  );
}
