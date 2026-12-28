import { NavLink, Outlet } from 'react-router-dom';
import Container from '../../components/common/Container.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

const tabClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

// Layout личного кабинета: общая шапка и вкладки, а содержимое вкладки подставляет Outlet
export default function ProfilePage() {
  useDocumentTitle('Личный кабинет');
  const { user } = useAuth();

  return (
    <Container>
      <SectionHeader title={`Привет, ${user.name.split(' ')[0]}`} subtitle="Личный кабинет" />
      <nav className="profile-tabs">
        <NavLink to="/profile" end className={tabClass}>Профиль</NavLink>
        <NavLink to="/profile/orders" className={tabClass}>Заказы</NavLink>
        <NavLink to="/profile/settings" className={tabClass}>Настройки</NavLink>
      </nav>
      <Outlet />
    </Container>
  );
}
