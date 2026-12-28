import { useEffect } from 'react';

// Заголовок вкладки браузера: раньше этот useEffect дублировался на каждой странице
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = `${title} | SubTrack`;
  }, [title]);
}
