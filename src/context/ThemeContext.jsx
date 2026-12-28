import { createContext, useContext, useEffect, useState } from 'react';
import PropTypes from 'prop-types';

// HW5, задание 1: ThemeContext — тема оформления, доступная всему приложению
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // HW4, задание 3: читаем сохранённую тему из localStorage при старте
    const saved = localStorage.getItem('subtrack-theme');
    return saved || 'light';
  });

  // HW4, задание 15: при первом входе подстраиваемся под системную тему и слушаем её смену
  useEffect(() => {
    const alreadyChosen = localStorage.getItem('subtrack-theme');
    if (alreadyChosen) return; // пользователь уже выбирал вручную — не перебиваем его выбор

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    setTheme(media.matches ? 'dark' : 'light');

    function handleChange(e) {
      setTheme(e.matches ? 'dark' : 'light');
    }
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  // сохраняем тему в localStorage при каждом изменении
  useEffect(() => {
    localStorage.setItem('subtrack-theme', theme);
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}
ThemeProvider.propTypes = { children: PropTypes.node.isRequired };

// кастомный хук — удобный доступ к контексту без лишнего импорта useContext в каждом файле
export function useTheme() {
  return useContext(ThemeContext);
}
