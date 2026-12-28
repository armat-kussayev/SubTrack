import { createContext, useCallback, useContext, useId, useMemo, useState } from 'react';
import PropTypes from 'prop-types';

// Compound Component + Context. Два режима: multiple=false — открыт один пункт, multiple — несколько сразу
const AccordionContext = createContext(null);
const ItemContext = createContext(null);

function useAccordion() {
  const context = useContext(AccordionContext);
  const item = useContext(ItemContext);
  if (!context || !item) throw new Error('Accordion.Title / Accordion.Content нужно использовать внутри <Accordion.Item>');
  return { ...context, id: item };
}

export default function Accordion({ children, multiple = false }) {
  const [openIds, setOpenIds] = useState([]);

  const toggle = useCallback(
    (id) => {
      setOpenIds((prev) => {
        if (prev.includes(id)) return prev.filter((openId) => openId !== id);
        return multiple ? [...prev, id] : [id]; // в одиночном режиме новый пункт заменяет открытый
      });
    },
    [multiple]
  );

  const value = useMemo(() => ({ openIds, toggle }), [openIds, toggle]);
  return (
    <AccordionContext.Provider value={value}>
      <div className="accordion">{children}</div>
    </AccordionContext.Provider>
  );
}

function AccordionItem({ children }) {
  const id = useId(); // уникальный id пункта без ручной нумерации
  return <ItemContext.Provider value={id}><div className="accordion-item">{children}</div></ItemContext.Provider>;
}

function AccordionTitle({ children }) {
  const { openIds, toggle, id } = useAccordion();
  const isOpen = openIds.includes(id);
  return (
    <button type="button" className="accordion-title" aria-expanded={isOpen} onClick={() => toggle(id)}>
      <span>{children}</span>
      <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
    </button>
  );
}

function AccordionContent({ children }) {
  const { openIds, id } = useAccordion();
  return openIds.includes(id) ? <div className="accordion-content">{children}</div> : null;
}

Accordion.Item = AccordionItem;
Accordion.Title = AccordionTitle;
Accordion.Content = AccordionContent;

Accordion.propTypes = { children: PropTypes.node.isRequired, multiple: PropTypes.bool };
AccordionItem.propTypes = { children: PropTypes.node.isRequired };
AccordionTitle.propTypes = { children: PropTypes.node.isRequired };
AccordionContent.propTypes = { children: PropTypes.node };
