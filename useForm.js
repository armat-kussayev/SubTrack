import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Container from '../../components/common/Container.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import Loader from '../../components/common/Loader.jsx';
import CardSkeleton from '../../components/common/CardSkeleton.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import Button from '../../components/common/Button.jsx';
import Toast from '../../components/common/Toast.jsx';
import ProductFilters from '../../components/product/ProductFilters.jsx';
import ProductStats from '../../components/product/ProductStats.jsx';
import ProductList from '../../components/product/ProductList.jsx';
import { useServices } from '../../context/ServicesContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import useProductFilters from '../../hooks/useProductFilters.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { filterAndSortProducts } from '../../utils/helpers.js';

// Единый раздел «Сервисы»: весь каталог и «мои подписки» (фильтр) в одном месте.
// Данные приходят из ServicesContext (API), поиск сглажен через useDebounce, фильтры лежат в URL (useSearchParams).
export default function ProductsPage() {
  useDocumentTitle('Сервисы');

  const { services, loading, error, refetch } = useServices();
  const { search, setSearch, debouncedSearch, category, setCategory, sort, setSort, onlyMine, setOnlyMine, reset } = useProductFilters();
  const { items: cartItems, addToCart } = useCart();
  const { favoriteIds, toggleFavorite } = useFavorites();
  const [toastMessage, setToastMessage] = useState('');

  // Уведомление при добавлении/удалении из избранного. Актуальный список читаем через ref,
  // чтобы обработчик не менялся при каждом клике — иначе React.memo у карточек перестал бы работать.
  const favoriteIdsRef = useRef(favoriteIds);
  favoriteIdsRef.current = favoriteIds;
  const handleToggleFavorite = useCallback(
    (product) => {
      const wasFavorite = favoriteIdsRef.current.includes(product.id);
      toggleFavorite(product.id);
      setToastMessage(wasFavorite ? `${product.name} удалён из избранного` : `${product.name} добавлен в избранное`);
    },
    [toggleFavorite]
  );
  const dismissToast = useCallback(() => setToastMessage(''), []);

  // Ссылка на настоящий <input> поиска (forwardRef) — по клавише «/» ставим на него фокус
  const searchRef = useRef(null);
  useEffect(() => {
    const handleKeyDown = (event) => {
      const typingNow = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
      if (event.key === '/' && !typingNow) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // useMemo: список пересчитывается только при смене данных или фильтров, а не на каждую набранную букву
  const visibleProducts = useMemo(
    () => filterAndSortProducts(services, { search: debouncedSearch, category, sort, onlyMine }),
    [services, debouncedSearch, category, sort, onlyMine]
  );

  return (
    <Container>
      <SectionHeader title="Сервисы" subtitle="Все сервисы в одном месте: подберите новый или управляйте своими подписками" />

      <ProductFilters
        searchRef={searchRef}
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        sort={sort}
        onSortChange={setSort}
        onlyMine={onlyMine}
        onOnlyMineChange={setOnlyMine}
        onReset={reset}
      />

      {loading && (
        <>
          <Loader />
          <div className="grid grid-3">{[1, 2, 3, 4, 5, 6].map((n) => <CardSkeleton key={n} />)}</div>
        </>
      )}
      {!loading && error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && (
        visibleProducts.length === 0 ? (
          <EmptyState message="Сервисы не найдены" description="Измените запрос или сбросьте фильтры.">
            <Button variant="outline" onClick={reset}>Сбросить фильтры</Button>
          </EmptyState>
        ) : (
          <>
            <ProductStats products={visibleProducts} />
            <ProductList
              products={visibleProducts}
              cartItems={cartItems}
              favoriteIds={favoriteIds}
              onAddToCart={addToCart}
              onToggleFavorite={handleToggleFavorite}
            />
          </>
        )
      )}

      <Toast message={toastMessage} onDismiss={dismissToast} />
    </Container>
  );
}
