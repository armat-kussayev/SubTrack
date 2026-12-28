import PropTypes from 'prop-types';
export default function Badge({ label, colorScheme }) {
  return <span className={`badge badge-${colorScheme}`}>{label}</span>;
}
Badge.propTypes = { label: PropTypes.string.isRequired, colorScheme: PropTypes.oneOf(['green', 'red', 'yellow']).isRequired };
