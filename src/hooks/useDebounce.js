import { useEffect, useState } from 'react';

// HW10: возвращает value не сразу, а только после паузы в delay мс
export default function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer); // пользователь печатает дальше — старый таймер отменяем
  }, [value, delay]);

  return debouncedValue;
}
