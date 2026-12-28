import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import Logo from '../common/Logo.jsx';
import Button from '../common/Button.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { useCart } from '../../context/CartContext.jsx';

const navLinkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Header({ logoSrc, navItems }) {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const { totalCount: favoritesCount } = useFavorites();
  const { totalCount: cartCount } = useCart();
  const navigate = useNavigate();

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  // отслеживаем ширину окна, переключаем мобильное меню
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // закрытие выпадающего меню профиля по клику вне его области
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) setIsUserMenuOpen(false);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  function handleLogout() {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  }

  return (
    <header className="header">
      <span className="brand"><Logo src={logoSrc} altText="Логотип SubTrack" width={32} height={32} /><b>SubTrack.</b></span>

      <nav className={isMobile ? (isMenuOpen ? 'nav nav-mobile open' : 'nav nav-mobile') : 'nav'}>
        {navItems.map(({ id, label, link }) => (
          <NavLink key={id} to={link} end={link === '/'} className={navLinkClass} onClick={() => setIsMenuOpen(false)}>
            {label}
          </NavLink>
        ))}
      </nav>

      {isMobile && <button className="burger" onClick={() => setIsMenuOpen((open) => !open)} aria-label="Меню"><Icon name="menu" /></button>}

      <button className="theme-toggle" onClick={toggleTheme} aria-label="Сменить тему">
        <Icon name={theme === 'light' ? 'moon' : 'sun'} />
      </button>

      <Link to="/favorites" className="favorites-link" aria-label="Избранное"><Icon name="heart" size={18} /> {favoritesCount}</Link>
      <Link to="/cart" className="favorites-link cart-link" aria-label="Корзина"><Icon name="bag" size={18} /> {cartCount}</Link>

      <div className="user-menu" ref={userMenuRef}>
        {isAuthenticated ? (
          <>
            <button className="avatar-btn" onClick={() => setIsUserMenuOpen((open) => !open)} aria-label="Меню профиля">
              <img src={user.avatarUrl} alt={user.name} width="36" height="36" />
            </button>
            {isUserMenuOpen && (
              <div className="dropdown">
                <span>@{user.username || user.name}</span>
                <Button variant="outline" onClick={() => { setIsUserMenuOpen(false); navigate('/profile'); }}>Личный кабинет</Button>
                <Button variant="secondary" onClick={handleLogout}>Выйти</Button>
              </div>
            )}
          </>
        ) : (
          <div className="auth-actions">
            <Link to="/register"><Button variant="primary">Регистрация</Button></Link>
            <Link to="/login"><Button variant="outline">Войти</Button></Link>
          </div>
        )}
      </div>
    </header>
  );
}
Header.propTypes = { logoSrc: PropTypes.string.isRequired, navItems: PropTypes.array.isRequired };
