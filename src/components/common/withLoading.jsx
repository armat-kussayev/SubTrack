import PropTypes from 'prop-types';
import Loader from './Loader.jsx';

// Higher-Order Component: принимает компонент и возвращает новый.
// Пока isLoading — показывает «Loading...», потом отдаёт управление исходному компоненту со всеми его props.
export default function withLoading(WrappedComponent) {
  function WithLoading({ isLoading, ...props }) {
    if (isLoading) return <Loader label="Loading..." />;
    return <WrappedComponent {...props} />;
  }
  WithLoading.displayName = `withLoading(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;
  WithLoading.propTypes = { isLoading: PropTypes.bool };
  return WithLoading;
}
