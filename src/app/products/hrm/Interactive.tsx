'use client';

import { useState, type ReactNode } from 'react';
import { steps, type Card } from './content';
import styles from './page.module.scss';

export function Features({ items, id, mobileCount = 0 }: { items: readonly Card[]; id: string; mobileCount?: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={styles.features} id={id}>
      <h3 className={styles.subheading}>Функциональные возможности</h3>
      <ul className={`${styles.featureGrid} ${expanded ? styles.expanded : ''}`} id={`${id}-list`}>
        {items.map((item, index) => (
          <li className={index >= mobileCount ? styles.extraCard : undefined} key={item.title}>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
            {item.details && <><h5>Руководителю поможет</h5><ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></>}
          </li>
        ))}
      </ul>
      <button className={`${styles.button} ${styles.mobileExpand}`} type="button" aria-expanded={expanded} aria-controls={`${id}-list`} onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Свернуть' : 'Показать все возможности'}
      </button>
    </div>
  );
}

export function MobileDetails({ children, id }: { children: ReactNode; id: string }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={`${styles.mobileDetails} ${expanded ? styles.expanded : ''}`}>
      <button className={`${styles.button} ${styles.mobileExpand}`} type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Свернуть' : 'Показать стоимость решения'}
      </button>
      <div className={styles.mobileDetailsContent} id={id}>{children}</div>
    </div>
  );
}

export function ModuleDetails({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={expanded ? styles.expandedModules : undefined}>
      <div id="uley-prices">{children}</div>
      <button className={`${styles.button} ${styles.mobileExpand}`} type="button" aria-expanded={expanded} aria-controls="uley-prices" onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Скрыть подробности' : 'Подробнее о модулях'}
      </button>
    </div>
  );
}

export function Process() {
  const [selected, setSelected] = useState(0);
  return (
    <section className={`${styles.container} ${styles.process}`} id="process" aria-labelledby="process-title">
      <p className={styles.label}>Процесс</p>
      <h2 className={styles.sectionTitle} id="process-title">Как мы работаем</h2>
      <ol className={styles.desktopSteps}>
        {steps.map((step, index) => <li key={step.title}><span>{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></li>)}
      </ol>
      <div className={styles.mobileSteps}>
        <div className={styles.stepButtons} aria-label="Этапы работы">
          {steps.map((step, index) => (
            <button type="button" key={step.title} aria-pressed={selected === index} aria-controls="process-detail" onClick={() => setSelected(index)}>
              <span>{String(index + 1).padStart(2, '0')}</span>{step.title}
            </button>
          ))}
        </div>
        <div className={styles.stepDetail} id="process-detail" aria-live="polite">
          <h3>{steps[selected].title}</h3><p>{steps[selected].description}</p>
        </div>
      </div>
    </section>
  );
}
