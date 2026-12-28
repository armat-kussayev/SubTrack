import PropTypes from 'prop-types';

// Layout Pattern (композиция): части страницы приходят как props, а Layout только раскладывает их по местам.
// Им собран и главный MainLayout сайта, и демо в UI-ките.
export default function Layout({ header, sidebar, footer, children, fullHeight = false }) {
  return (
    <div className={fullHeight ? 'layout layout-full' : 'layout'}>
      {header}
      <div className="layout-body">
        {sidebar && <aside className="layout-sidebar">{sidebar}</aside>}
        <div className="layout-main">{children}</div>
      </div>
      {footer}
    </div>
  );
}
Layout.propTypes = {
  header: PropTypes.node,
  sidebar: PropTypes.node,
  footer: PropTypes.node,
  children: PropTypes.node,
  fullHeight: PropTypes.bool,
};
