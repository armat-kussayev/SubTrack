import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

// Render Props: DataLoader сам грузит данные и следит за loading / error,
// а КАК их показать — решает функция-потомок: {(data, loading, error) => <UI />}
// Важно: loadData должна быть стабильной (объявлена вне компонента или обёрнута в useCallback).
export default function DataLoader({ loadData, children }) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    loadData()
      .then((data) => !cancelled && setState({ data, loading: false, error: null }))
      .catch((err) => !cancelled && setState({ data: null, loading: false, error: err.message }));

    return () => {
      cancelled = true; // ответ пришёл уже после размонтирования — игнорируем
    };
  }, [loadData]);

  return children(state.data, state.loading, state.error);
}
DataLoader.propTypes = { loadData: PropTypes.func.isRequired, children: PropTypes.func.isRequired };
