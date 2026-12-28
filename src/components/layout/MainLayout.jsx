import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Layout from './Layout.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { icon, navItems, socialLinks } from '../../data/siteData.js';

const logo = icon('S', '#4F6B32');

// Единый каркас всех страниц: Header + основная область + Footer (собран из универсального Layout)
export default function MainLayout() {
  const { pathname } = useLocation();

  // прокрутка наверх при переходе на новую страницу
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Layout
      fullHeight
      header={<Header logoSrc={logo} navItems={navItems} />}
      footer={<Footer logoSrc={logo} copyrightText="© 2026 SubTrack. Все права защищены." socialLinks={socialLinks} />}
    >
      <main>
        {/* Outlet — сюда подставляется текущая страница */}
        <Outlet />
      </main>
    </Layout>
  );
}
