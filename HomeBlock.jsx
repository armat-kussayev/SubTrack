import PropTypes from 'prop-types';
export default function Container({ children, maxWidth = 1100 }) {
  return <div className="container" style={{ maxWidth }}>{children}</div>;
}
Container.propTypes = { children: PropTypes.node.isRequired, maxWidth: PropTypes.number };
