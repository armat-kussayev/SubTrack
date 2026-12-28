import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { readStorage, writeStorage } from '../utils/storage.js';
import { hashPassword } from '../utils/helpers.js';

// AuthContext: сессия пользователя + локальная «база» зарегистрированных аккаунтов (учебный вариант без сервера).
// Войти можно только в собственный аккаунт, созданный через регистрацию.
const AuthContext = createContext(null);

const TOKEN_KEY = 'subtrack-token';
const USER_KEY = 'subtrack-user';
const ACCOUNTS_KEY = 'subtrack-accounts';

// «Запомнить меня» = сессия в localStorage (живёт после закрытия браузера), иначе в sessionStorage (до закрытия вкладки).
// Сессия считается действительной, только если есть и токен, и данные пользователя.
function readSession() {
  for (const store of [localStorage, sessionStorage]) {
    if (!store.getItem(TOKEN_KEY)) continue;
    try {
      const savedUser = JSON.parse(store.getItem(USER_KEY));
      if (savedUser) return savedUser;
    } catch {
      /* повреждённые данные — считаем, что сессии нет */
    }
  }
  return null;
}

// наружу (в профиль, шапку) хеш пароля не отдаём
function toPublicUser(account) {
  const { passwordHash, ...publicUser } = account;
  return publicUser;
}

export function AuthProvider({ children }) {
  // сессию читаем сразу, чтобы гость без задержки попадал на вход
  const [user, setUser] = useState(readSession);
  const isCheckingSession = false;

  const startSession = useCallback((userData, remember = true) => {
    const store = remember ? localStorage : sessionStorage;
    store.setItem(TOKEN_KEY, 'demo-token');
    store.setItem(USER_KEY, JSON.stringify(userData));
    setUser(userData);
  }, []);

  // Регистрация: сохраняем аккаунт и сразу входим в него. Возвращает { ok, user } или { ok: false, field, error }.
  const register = useCallback(
    ({ password, ...profile }) => {
      const accounts = readStorage(ACCOUNTS_KEY, []);
      if (accounts.some((a) => a.email.toLowerCase() === profile.email.toLowerCase())) {
        return { ok: false, field: 'email', error: 'Пользователь с таким email уже зарегистрирован' };
      }
      if (accounts.some((a) => a.username.toLowerCase() === profile.username.toLowerCase())) {
        return { ok: false, field: 'name', error: 'Это имя уже занято, выберите другое' };
      }
      const account = { ...profile, passwordHash: hashPassword(password) };
      writeStorage(ACCOUNTS_KEY, [...accounts, account]);
      const publicUser = toPublicUser(account);
      startSession(publicUser, true);
      return { ok: true, user: publicUser };
    },
    [startSession]
  );

  // Вход по email или имени пользователя (by: 'email' | 'username')
  const loginWithCredentials = useCallback(
    ({ identifier, by, password, remember }) => {
      const needle = identifier.trim().toLowerCase();
      const account = readStorage(ACCOUNTS_KEY, []).find((a) => (by === 'email' ? a.email : a.username).toLowerCase() === needle);
      if (!account || account.passwordHash !== hashPassword(password)) {
        return { ok: false, error: 'Неверный логин или пароль' };
      }
      const publicUser = toPublicUser(account);
      startSession(publicUser, remember);
      return { ok: true, user: publicUser };
    },
    [startSession]
  );

  const logout = useCallback(() => {
    [localStorage, sessionStorage].forEach((store) => {
      store.removeItem(TOKEN_KEY);
      store.removeItem(USER_KEY);
    });
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isAuthenticated: user !== null, isCheckingSession, loginWithCredentials, register, logout }),
    [user, isCheckingSession, loginWithCredentials, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
AuthProvider.propTypes = { children: PropTypes.node.isRequired };

export function useAuth() {
  return useContext(AuthContext);
}
