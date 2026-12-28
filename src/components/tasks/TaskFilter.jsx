import PropTypes from 'prop-types';

export const FILTERS = ['All', 'Active', 'Completed'];

// HW11: три кнопки фильтра. aria-pressed сообщает (и тестам, и скринридерам), какой фильтр выбран
export default function TaskFilter({ current, onChange }) {
  return (
    <div className="filter" role="group" aria-label="Фильтр задач">
      {FILTERS.map((name) => (
        <button key={name} className={name === current ? 'chip active' : 'chip'} aria-pressed={name === current} onClick={() => onChange(name)}>
          {name}
        </button>
      ))}
    </div>
  );
}
TaskFilter.propTypes = { current: PropTypes.oneOf(FILTERS).isRequired, onChange: PropTypes.func.isRequired };
