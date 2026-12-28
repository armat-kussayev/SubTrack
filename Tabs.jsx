import { Link, Navigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import Container from '../../components/common/Container.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import LoginForm from '../../components/forms/LoginForm.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

export default function LoginPage() {
  useDocumentTitle('Вход');
  const { isAuthenticated } = useAuth();

  // уже вошли — на странице входа делать нечего
  if (isAuthenticated) return <Navigate to="/profile" replace />;

  return (
    <AuthLayout><Container maxWidth={420}>
      <SectionHeader title="Вход" subtitle="Войдите в свой аккаунт SubTrack" align="center" />
      <LoginForm />
      <p className="login-register">Нет аккаунта? <Link to="/register" className="text-link">Зарегистрироваться</Link></p>
    </Container></AuthLayout>
  );
}
