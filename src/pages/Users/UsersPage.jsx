import { useMemo, useState } from 'react';
import Container from '../../components/common/Container.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import Button from '../../components/common/Button.jsx';
import Select from '../../components/common/Select.jsx';
import SearchInput from '../../components/common/SearchInput.jsx';
import Loader from '../../components/common/Loader.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import UserList from '../../components/users/UserList.jsx';
import useFetch from '../../hooks/useFetch.js';
import useDebounce from '../../hooks/useDebounce.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { USERS_URL } from '../../services/api.js';

const ALL_COMPANIES = 'Все компании';

export default function UsersPage() {
  useDocumentTitle('Сообщество');

  const { data, loading, error, refetch } = useFetch(USERS_URL);
  const [search, setSearch] = useState('');
  const [company, setCompany] = useState(ALL_COMPANIES);
  const debouncedSearch = useDebounce(search, 500); // поиск срабатывает через 500 мс после паузы в наборе

  // список компаний для select берём из уже загруженных данных
  const companies = useMemo(() => (data ? [...new Set(data.map((u) => u.company.name))].sort() : []), [data]);

  // поиск и фильтр работают на уже полученных данных — новых запросов к API нет
  const filteredUsers = useMemo(() => {
    if (!data) return [];
    const query = debouncedSearch.trim().toLowerCase();
    return data.filter((u) => u.name.toLowerCase().includes(query) && (company === ALL_COMPANIES || u.company.name === company));
  }, [data, debouncedSearch, company]);

  function handleClearSearch() {
    setSearch('');
    setCompany(ALL_COMPANIES);
  }

  return (
    <Container>
      <SectionHeader title="Сообщество" subtitle="Участники SubTrack, которые делятся своими подборками подписок" />

      {loading && <Loader />}
      {!loading && error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && data && (
        <>
          <div className="toolbar">
            <SearchInput value={search} onChange={setSearch} placeholder="Поиск по имени..." />
            <Select aria-label="Компания" options={[ALL_COMPANIES, ...companies]} value={company} onChange={setCompany} />
            <Button variant="outline" onClick={handleClearSearch}>Очистить поиск</Button>
            <Button variant="secondary" onClick={refetch}>Повторить запрос</Button>
          </div>
          <UserList users={filteredUsers} />
        </>
      )}
    </Container>
  );
}
