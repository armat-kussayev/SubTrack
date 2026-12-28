import PropTypes from 'prop-types';

export default function Logo({ src, altText, width, height }) {
  return <img className="logo" src={src} alt={altText} width={width} height={height} />;
}
Logo.propTypes = { src: PropTypes.string.isRequired, altText: PropTypes.string.isRequired, width: PropTypes.number, height: PropTypes.number };
