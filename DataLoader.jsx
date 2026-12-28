import ScrollProgress from '../../components/layout/ScrollProgress.jsx';
import Container from '../../components/common/Container.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

export default function AboutPage() {
  useDocumentTitle('О проекте');

  return (
    <>
      <ScrollProgress />
      <Container maxWidth={700}>
        <SectionHeader title="О проекте" subtitle="Зачем нужен SubTrack" />
        <p>
          SubTrack помогает не терять контроль над подписками: Netflix, Spotify, облачные хранилища
          и рабочие инструменты часто списывают деньги незаметно. Мы собираем все регулярные платежи
          в одном месте, показываем расходы по купленным подпискам.
        </p>
        <p>
          Проект сделан в учебных целях: здесь отрабатываются передача данных через props,
          побочные эффекты (useEffect), глобальное состояние (Context API) и маршрутизация (React Router).
        </p>
        <p>
          Прокрутите страницу — вверху появится полоса прогресса чтения, собранная на useEffect
          и событии скролла.
        </p>
      </Container>
    </>
  );
}
