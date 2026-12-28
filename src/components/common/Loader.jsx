import PropTypes from 'prop-types';

export default function Loader({ label = 'Загрузка...' }) {
  return (
    <div className="loader" role="status">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
Loader.propTypes = { label: PropTypes.string };
