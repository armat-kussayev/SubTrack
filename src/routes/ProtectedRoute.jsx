import PropTypes from 'prop-types';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Loader from '../components/common/Loader.jsx';

// Защищённый маршрут: пускает только авторизованных, остальных отправляет на /login
// и запоминает исходную страницу (state.from), чтобы после входа вернуть пользователя туда
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isCheckingSession } = useAuth();
  const location = useLocation();

  if (isCheckingSession) return <Loader label="Проверяем вход..." />;
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />;

  return children;
}
ProtectedRoute.propTypes = { children: PropTypes.node.isRequired };
