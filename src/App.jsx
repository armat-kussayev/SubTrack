import { ThemeProvider } from './context/ThemeContext.jsx';
import { Fragment } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { FavoritesProvider } from './context/FavoritesContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { ServicesProvider } from './context/ServicesContext.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

// Провайдеры общего состояния + маршруты. BrowserRouter подключён в main.jsx.
export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <UserData />
      </AuthProvider>
    </ThemeProvider>
  );
}

// key по пользователю: при смене аккаунта корзина, заказы и избранное загружаются заново
function UserData() {
  const owner = useAuth()?.user?.email || 'guest';
  return (
    <Fragment key={owner}>
      <FavoritesProvider>
        <CartProvider>
          <ServicesProvider>
            <AppRoutes />
          </ServicesProvider>
        </CartProvider>
      </FavoritesProvider>
    </Fragment>
  );
}
