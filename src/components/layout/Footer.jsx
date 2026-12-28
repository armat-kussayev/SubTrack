import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import Logo from '../common/Logo.jsx';

export default function Footer({ logoSrc, copyrightText, socialLinks }) {
  return (
    <footer className="footer">
      <Logo src={logoSrc} altText="Логотип SubTrack" width={28} height={28} />
      <nav className="footer-links">
        <Link to="/about">О проекте</Link>
        <Link to="/products">Сервисы</Link>
        <Link to="/patterns">UI-кит</Link>
        <Link to="/form-builder">Конструктор форм</Link>
      </nav>
      <ul>
        {socialLinks.map(({ id, platform, url, icon }) => (
          <li key={id}><a href={url} target="_blank" rel="noreferrer"><Icon name={icon} size={16} /> {platform}</a></li>
        ))}
      </ul>
      <small>{copyrightText}</small>
    </footer>
  );
}
Footer.propTypes = { logoSrc: PropTypes.string.isRequired, copyrightText: PropTypes.string.isRequired, socialLinks: PropTypes.array.isRequired };
