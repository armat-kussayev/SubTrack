import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function ProfileSettingsTab() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="settings">
      <p>Email: {user.email}</p>
      <p>Текущая тема: {theme === 'light' ? 'Светлая' : 'Тёмная'}</p>
      <div className="card-actions">
        <Button variant="outline" onClick={toggleTheme}>Переключить тему</Button>
        <Button variant="secondary" onClick={handleLogout}>Выйти из аккаунта</Button>
      </div>
    </div>
  );
}
