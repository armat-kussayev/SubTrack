import { Children, cloneElement, createContext, isValidElement, useContext, useMemo, useState } from 'react';
import PropTypes from 'prop-types';

// Compound Component: Tabs хранит выбранную вкладку и раздаёт её частям (List / Tab / Panel) через Context
const TabsContext = createContext(null);

function useTabs() {
  const context = useContext(TabsContext);
  if (!context) throw new Error('Tabs.* нужно использовать внутри <Tabs>');
  return context;
}

export default function Tabs({ children, defaultIndex = 0 }) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const value = useMemo(() => ({ activeIndex, setActiveIndex }), [activeIndex]);

  // каждой Tabs.Panel автоматически присваиваем порядковый номер — пользователю не нужно писать index вручную
  let panelIndex = 0;
  const content = Children.map(children, (child) =>
    isValidElement(child) && child.type === TabsPanel ? cloneElement(child, { index: panelIndex++ }) : child
  );

  return (
    <TabsContext.Provider value={value}>
      <div className="tabs">{content}</div>
    </TabsContext.Provider>
  );
}

function TabsList({ children }) {
  const indexed = Children.map(children, (child, index) => (isValidElement(child) ? cloneElement(child, { index }) : child));
  return <div className="tabs-list" role="tablist">{indexed}</div>;
}

function TabsTab({ children, index }) {
  const { activeIndex, setActiveIndex } = useTabs();
  const isActive = activeIndex === index;
  return (
    <button type="button" role="tab" aria-selected={isActive} className={isActive ? 'tab active' : 'tab'} onClick={() => setActiveIndex(index)}>
      {children}
    </button>
  );
}

function TabsPanel({ children, index }) {
  const { activeIndex } = useTabs();
  if (activeIndex !== index) return null;
  return <div className="tabs-panel" role="tabpanel">{children}</div>;
}

Tabs.List = TabsList;
Tabs.Tab = TabsTab;
Tabs.Panel = TabsPanel;

Tabs.propTypes = { children: PropTypes.node.isRequired, defaultIndex: PropTypes.number };
TabsList.propTypes = { children: PropTypes.node.isRequired };
TabsTab.propTypes = { children: PropTypes.node.isRequired, index: PropTypes.number };
TabsPanel.propTypes = { children: PropTypes.node, index: PropTypes.number };
