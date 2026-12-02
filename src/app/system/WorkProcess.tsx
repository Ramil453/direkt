'use client';

import { useEffect, useRef, useState } from 'react';
import { workStages } from './content';
import styles from './landing.module.scss';

export default function WorkProcess() {
  const ref = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={`${styles.container} ${styles.work}`} aria-labelledby="work-title">
      <h2 id="work-title">Как мы работаем</h2>
      <ol className={`${styles.workList} ${started ? styles.workStarted : ''}`}>
        {workStages.map(([title, description], index) => (
          <li key={title}>
            <span className={styles.workNumber}>{String(index + 1).padStart(2, '0')}</span>
            <div><h3>{title}</h3><p>{description}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
