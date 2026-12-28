import { useCallback, useEffect, useState } from 'react';
import { request } from '../services/api.js';

// Кастомный хук: загрузка данных, состояния loading / error и повторный запрос (refetch)
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // reloadKey нужен для refetch: меняем число -> эффект ниже запускается заново
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    const controller = new AbortController(); // отмена запроса, если URL сменился или компонент убрали

    async function load() {
      setLoading(true);
      setError(null);
      try {
        setData(await request(url, { signal: controller.signal }));
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort(); // cleanup
  }, [url, reloadKey]);

  return { data, loading, error, refetch };
}
