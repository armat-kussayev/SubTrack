import { useNavigate, useParams } from 'react-router-dom';
import Container from '../../components/common/Container.jsx';
import Button from '../../components/common/Button.jsx';
import Card from '../../components/common/Card.jsx';
import Loader from '../../components/common/Loader.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import useFetch from '../../hooks/useFetch.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { userPostsUrl, userUrl } from '../../services/api.js';

export default function UserDetailsPage() {
  const { id } = useParams(); // id берём из адреса /users/:id
  const navigate = useNavigate();

  // один и тот же хук useFetch — для пользователя и для его постов
  const { data: user, loading, error, refetch } = useFetch(userUrl(id));
  const { data: posts, loading: postsLoading, error: postsError } = useFetch(userPostsUrl(id));

  useDocumentTitle(user ? user.name : 'Пользователь');

  return (
    <Container maxWidth={800}>
      <div className="card-actions" style={{ margin: '24px 0 8px' }}>
        <Button variant="outline" onClick={() => navigate('/users')}>Назад</Button>
      </div>

      {loading && <Loader />}
      {!loading && error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && user && (
        <>
          <h1>{user.name}</h1>
          <ul className="details">
            <li>Username: @{user.username}</li>
            <li>Email: {user.email}</li>
            <li>Телефон: {user.phone}</li>
            <li>Компания: {user.company.name}</li>
            <li>Город: {user.address.city}</li>
          </ul>

          <h3>Посты пользователя</h3>
          {postsLoading && <Loader label="Загрузка постов..." />}
          {postsError && <p className="field-error">{postsError}</p>}
          {posts && posts.length === 0 && <EmptyState message="Постов пока нет." />}
          {posts && posts.map((post) => (
            <Card key={post.id} className="post-card" title={post.title}>
              <p>{post.body}</p>
            </Card>
          ))}
        </>
      )}
    </Container>
  );
}
