import PropTypes from 'prop-types';
import { PATHS } from '../../data/icons.js';

// Тонкие линейные иконки; цвет берут из текста, поэтому подходят обеим темам
export default function Icon({ name, size = 20, filled = false }) {
  return (
    <svg className="ui-icon" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
Icon.propTypes = { name: PropTypes.string.isRequired, size: PropTypes.number, filled: PropTypes.bool };
