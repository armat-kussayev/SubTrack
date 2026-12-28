import { Link } from 'react-router-dom';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

export default function NotFoundPage() {
  useDocumentTitle('Страница не найдена');

  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Такой страницы не существует.</p>
      <Link to="/"><button className="btn btn-primary">На главную</button></Link>
    </div>
  );
}
