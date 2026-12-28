import { Link, Navigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import Container from '../../components/common/Container.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import RegisterForm from '../../components/forms/RegisterForm.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

export default function RegisterPage() {
  useDocumentTitle('Регистрация');
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) return <Navigate to="/profile" replace />;

  return (
    <AuthLayout><Container maxWidth={560}>
      <SectionHeader title="Регистрация" subtitle="Создайте аккаунт, чтобы следить за подписками" />
      <RegisterForm />
      <p className="login-register">Уже есть аккаунт? <Link to="/login" className="text-link">Войти</Link></p>
    </Container></AuthLayout>
  );
}
