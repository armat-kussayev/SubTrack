import PropTypes from 'prop-types';
export default function CategoryFilter({ categories, activeCategory, onSelect }) {
  return (
    <div className="filter">
      {categories.map((category) => (
        <button key={category} className={category === activeCategory ? 'chip active' : 'chip'} onClick={() => onSelect(category)}>
          {category}
        </button>
      ))}
    </div>
  );
}
CategoryFilter.propTypes = { categories: PropTypes.arrayOf(PropTypes.string).isRequired, activeCategory: PropTypes.string.isRequired, onSelect: PropTypes.func };
