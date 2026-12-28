import PropTypes from 'prop-types';

// Универсальная карточка: не знает, что внутри — это решает родитель через children.
// title и size — необязательные настройки, className позволяет дополнить стиль снаружи.
export default function Card({ title, size = 'medium', as: Tag = 'article', className = '', children, ...rest }) {
  return (
    <Tag className={`card card-${size} ${className}`.trim()} {...rest}>
      {title && <h3 className="card-title">{title}</h3>}
      {children}
    </Tag>
  );
}
Card.propTypes = {
  title: PropTypes.string,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  as: PropTypes.elementType,
  className: PropTypes.string,
  children: PropTypes.node,
};
