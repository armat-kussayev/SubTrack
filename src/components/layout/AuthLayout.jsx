import { useState } from 'react';
import PropTypes from 'prop-types';

// Страницы входа и регистрации: форма слева, видео справа
export default function AuthLayout({ children }) {
  const [muted, setMuted] = useState(true); // браузеры разрешают автозапуск только без звука

  return (
    <div className="auth-page">
      <div className="auth-form">{children}</div>
      <div className="auth-media">
        <div className="auth-video">
        <video src={import.meta.env.BASE_URL + 'video/auth.mp4'} autoPlay loop muted={muted} playsInline aria-hidden="true" />
        <button type="button" className="auth-sound" onClick={() => setMuted((value) => !value)}>
          {muted ? 'Включить звук' : 'Выключить звук'}
        </button>
        </div>
      </div>
    </div>
  );
}
AuthLayout.propTypes = { children: PropTypes.node.isRequired };
