import { useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage.js';

// Состояние, которое автоматически сохраняется в localStorage (корзина, избранное, задачи).
// initialValue может быть функцией — её вызовут только если в хранилище ещё ничего нет (удобно для миграции старых данных).
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = readStorage(key, undefined);
    if (saved !== undefined) return saved;
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  return [value, setValue];
}
