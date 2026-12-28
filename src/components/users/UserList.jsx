import PropTypes from 'prop-types';
import UserCard from './UserCard.jsx';
import EmptyState from '../common/EmptyState.jsx';

export default function UserList({ users }) {
  if (users.length === 0) return <EmptyState message="Пользователи не найдены" />;

  return (
    <div className="grid grid-3">
      {users.map((user) => <UserCard key={user.id} user={user} />)}
    </div>
  );
}
UserList.propTypes = { users: PropTypes.array.isRequired };
