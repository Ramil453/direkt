'use client';

import { useId, useState, type ReactNode } from 'react';
import styles from './page.module.scss';

export default function Expandable({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();

  return <div className={styles.extra}>
    <button type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)}>
      {expanded ? 'Свернуть' : 'Еще'}
    </button>
    <div id={id} className={`${styles.extraContent} ${expanded ? styles.expanded : ''}`}>{children}</div>
  </div>;
}
