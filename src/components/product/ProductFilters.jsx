import PropTypes from 'prop-types';
import SearchInput from '../common/SearchInput.jsx';
import CategoryFilter from '../common/CategoryFilter.jsx';
import Select from '../common/Select.jsx';
import Checkbox from '../common/Checkbox.jsx';
import Button from '../common/Button.jsx';
import { categories } from '../../data/siteData.js';
import { SORT_OPTIONS } from '../../utils/helpers.js';

// Панель фильтров: поиск, категории, сортировка и «только мои подписки».
// Состояние хранит родитель (useProductFilters), здесь только форма.
export default function ProductFilters({ search, onSearchChange, category, onCategoryChange, sort, onSortChange, onlyMine, onOnlyMineChange, onReset, searchRef }) {
  return (
    <div className="filters">
      <SearchInput ref={searchRef} value={search} onChange={onSearchChange} placeholder="Поиск по названию (нажмите «/»)" />
      <CategoryFilter categories={categories} activeCategory={category} onSelect={onCategoryChange} />
      <div className="filters-row">
        <Select aria-label="Сортировка" options={SORT_OPTIONS} value={sort} onChange={onSortChange} />
        <Checkbox label="Только мои подписки" checked={onlyMine} onChange={onOnlyMineChange} />
        <Button variant="outline" onClick={onReset}>Сбросить</Button>
      </div>
    </div>
  );
}
ProductFilters.propTypes = {
  search: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  category: PropTypes.string.isRequired,
  onCategoryChange: PropTypes.func.isRequired,
  sort: PropTypes.string.isRequired,
  onSortChange: PropTypes.func.isRequired,
  onlyMine: PropTypes.bool.isRequired,
  onOnlyMineChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
  searchRef: PropTypes.oneOfType([PropTypes.func, PropTypes.shape({ current: PropTypes.any })]),
};
