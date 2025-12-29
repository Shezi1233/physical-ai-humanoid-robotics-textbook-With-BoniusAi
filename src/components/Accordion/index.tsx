import React, { useState } from 'react';
import styles from './styles.module.css';

interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export default function Accordion({
  items,
  allowMultiple = false,
}: AccordionProps): JSX.Element {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  const toggleItem = (index: number) => {
    setOpenItems((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleItem(index);
    }
  };

  return (
    <div className={styles.accordion} role="region" aria-label="Accordion">
      {items.map((item, index) => {
        const isOpen = openItems.has(index);
        const contentId = `accordion-content-${index}`;
        const triggerId = `accordion-trigger-${index}`;

        return (
          <div
            key={index}
            className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}
          >
            <button
              id={triggerId}
              className={styles.trigger}
              onClick={() => toggleItem(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              aria-expanded={isOpen}
              aria-controls={contentId}
              type="button"
            >
              <span className={styles.title}>{item.title}</span>
              <span className={styles.icon} aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            <div
              id={contentId}
              className={`${styles.content} ${isOpen ? styles.contentOpen : ''}`}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
            >
              <div className={styles.contentInner}>{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
