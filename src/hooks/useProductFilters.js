import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useDebounce from './useDebounce.js';

// Фильтры каталога живут в адресной строке (?q=...&category=...&sort=...&mine=1), поэтому ссылкой можно поделиться,
// а кнопка «Назад» возвращает к тем же фильтрам. Поиск дополнительно «сглажен» через useDebounce.
export default function useProductFilters() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'Все';
  const sort = params.get('sort') || 'default';
  const onlyMine = params.get('mine') === '1';

  const [search, setSearch] = useState(params.get('q') || '');
  const debouncedSearch = useDebounce(search, 500);

  // записываем в URL не каждую букву, а уже «устоявшееся» значение поиска
  useEffect(() => {
    if ((params.get('q') || '') === debouncedSearch) return;
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (debouncedSearch) next.set('q', debouncedSearch);
        else next.delete('q');
        return next;
      },
      { replace: true }
    );
  }, [debouncedSearch, params, setParams]);

  const setParam = useCallback(
    (key, value, defaultValue) => {
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        if (value === defaultValue) next.delete(key);
        else next.set(key, value);
        return next;
      });
    },
    [setParams]
  );

  const setCategory = useCallback((value) => setParam('category', value, 'Все'), [setParam]);
  const setSort = useCallback((value) => setParam('sort', value, 'default'), [setParam]);
  const setOnlyMine = useCallback((checked) => setParam('mine', checked ? '1' : '0', '0'), [setParam]);
  const reset = useCallback(() => {
    setSearch('');
    setParams({});
  }, [setParams]);

  const isFiltered = Boolean(search || debouncedSearch || category !== 'Все' || sort !== 'default' || onlyMine);

  return { search, setSearch, debouncedSearch, category, setCategory, sort, setSort, onlyMine, setOnlyMine, reset, isFiltered };
}
