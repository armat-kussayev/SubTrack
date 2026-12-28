import PropTypes from 'prop-types';
export default function SectionHeader({ title, subtitle, align = 'left', id }) {
  return (
    <header className={`section-header align-${align}`} id={id}>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </header>
  );
}
SectionHeader.propTypes = { title: PropTypes.string.isRequired, subtitle: PropTypes.string, align: PropTypes.oneOf(['left', 'center']), id: PropTypes.string };
