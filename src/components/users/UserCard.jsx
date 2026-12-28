import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Card from '../common/Card.jsx';

// Карточка участника сообщества. Данные приходят через props
export default function UserCard({ user }) {
  return (
    <Card className="user-card" title={user.name}>
      <p className="muted">@{user.username}</p>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <p><strong>{user.company.name}</strong></p>
      <Link to={`/users/${user.id}`} className="btn btn-outline">Подробнее</Link>
    </Card>
  );
}
UserCard.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
    company: PropTypes.shape({ name: PropTypes.string.isRequired }).isRequired,
  }).isRequired,
};
