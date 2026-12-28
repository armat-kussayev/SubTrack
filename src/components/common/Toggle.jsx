import { createContext, useContext, useMemo, useState } from 'react';
import PropTypes from 'prop-types';

// Compound Component: Toggle.Button переключает, Toggle.Content показывается или скрывается
const ToggleContext = createContext(null);

function useToggle() {
  const context = useContext(ToggleContext);
  if (!context) throw new Error('Toggle.* нужно использовать внутри <Toggle>');
  return context;
}

export default function Toggle({ children, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const value = useMemo(() => ({ isOpen, toggle: () => setIsOpen((open) => !open) }), [isOpen]);
  return <ToggleContext.Provider value={value}>{children}</ToggleContext.Provider>;
}

function ToggleButton({ children }) {
  const { isOpen, toggle } = useToggle();
  return (
    <button type="button" className="btn btn-outline" aria-expanded={isOpen} onClick={toggle}>
      {children ?? (isOpen ? 'Скрыть' : 'Показать подробнее')}
    </button>
  );
}

function ToggleContent({ children }) {
  const { isOpen } = useToggle();
  return isOpen ? <div className="toggle-content">{children}</div> : null;
}

Toggle.Button = ToggleButton;
Toggle.Content = ToggleContent;

Toggle.propTypes = { children: PropTypes.node.isRequired, defaultOpen: PropTypes.bool };
ToggleButton.propTypes = { children: PropTypes.node };
ToggleContent.propTypes = { children: PropTypes.node };
