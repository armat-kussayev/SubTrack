import { createContext, useCallback, useContext, useMemo } from 'react';
import PropTypes from 'prop-types';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { useAuth } from './AuthContext.jsx';

// Избранное: список id сервисов. Подписки и сервисы теперь один раздел, поэтому и избранное одно.
const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const owner = useAuth()?.user?.email.toLowerCase() || 'guest';
  const [favoriteIds, setFavoriteIds] = useLocalStorage(`subtrack-favorites:${owner}`, []);

  const isFavorite = useCallback((id) => favoriteIds.includes(id), [favoriteIds]);

  const toggleFavorite = useCallback(
    (id) => setFavoriteIds((prev) => (prev.includes(id) ? prev.filter((favoriteId) => favoriteId !== id) : [...prev, id])),
    [setFavoriteIds]
  );

  const clearFavorites = useCallback(() => setFavoriteIds([]), [setFavoriteIds]);

  const value = useMemo(
    () => ({ favoriteIds, totalCount: favoriteIds.length, isFavorite, toggleFavorite, clearFavorites }),
    [favoriteIds, isFavorite, toggleFavorite, clearFavorites]
  );
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
FavoritesProvider.propTypes = { children: PropTypes.node.isRequired };

export function useFavorites() {
  return useContext(FavoritesContext);
}
