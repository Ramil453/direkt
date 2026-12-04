'use client';

import { useState } from 'react';
import { capabilities } from './content';
import styles from './page.module.scss';

export default function Capabilities() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className={`${styles.container} ${styles.capabilities}`} id="capabilities" aria-labelledby="capabilities-title">
      <p className={styles.label}>Возможности</p>
      <h2 className={styles.sectionTitle} id="capabilities-title">Функциональные возможности</h2>
      <ul className={`${styles.capabilityGrid} ${expanded ? styles.expanded : ''}`} id="capability-list">
        {capabilities.map((item, index) => (
          <li className={index >= 3 ? styles.additionalCapability : undefined} key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
      <button className={`${styles.button} ${styles.moreButton}`} type="button" aria-expanded={expanded} aria-controls="capability-list" onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Свернуть' : 'Узнать больше'}
      </button>
    </section>
  );
}
