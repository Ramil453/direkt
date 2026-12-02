'use client';

import { useEffect, useRef, useState } from 'react';
import { levels, stages } from './content';
import styles from './page.module.scss';

function Arrows({ previous, next }: { previous: () => void; next: () => void }) {
  return (
    <div className={styles.arrows}>
      <button type="button" onClick={previous} aria-label="Предыдущий">
        ←
      </button>
      <button type="button" onClick={next} aria-label="Следующий">
        →
      </button>
    </div>
  );
}

export function Levels() {
  const [active, setActive] = useState(0);
  const level = levels[active];
  return (
    <section className={`${styles.container} ${styles.levels}`} id="products">
      <h2>Три уровня одной системы</h2>
      <p className={styles.levelLead}>
        Каждый продукт ART решает свою задачу: от базовой визуальной упаковки до полноценной
        бренд-платформы и дизайн-системы для digital-среды
      </p>
      <div className={styles.levelDesktop}>
        {levels.slice(0, 2).map((item) => (
          <div className={styles.levelRow} key={item.title}>
            <article>
              <h3>{item.title}</h3>
              <strong>{item.lead}</strong>
              <p>{item.description}</p>
              <ul>
                {item.items.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </article>
          </div>
        ))}
      </div>
      <div className={styles.levelMobile}>
        <div className={styles.selector} aria-label="Уровни системы">
          {levels.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <span>0{index + 1}</span>
              <strong>{item.title}</strong>
              <small>{item.duration}</small>
            </button>
          ))}
        </div>
        <article className={styles.selectionCard} aria-live="polite">
          <div className={styles.cardHeading}>
            <h3>{level.title}</h3>
            <small>{level.duration}</small>
          </div>
          {level.lead && <strong>{level.lead}</strong>}
          {level.items.length > 0 && (
            <ul>
              {level.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {level.description && <p>{level.description}</p>}
          <Arrows
            previous={() => setActive((active + levels.length - 1) % levels.length)}
            next={() => setActive((active + 1) % levels.length)}
          />
        </article>
      </div>
    </section>
  );
}

export function WorkProcess() {
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const stage = stages[active];
  return (
    <section ref={ref} className={`${styles.container} ${styles.work}`}>
      <p className={styles.eyebrow}>ПРОЦЕСС</p>
      <h2>Как мы работаем</h2>
      <ol className={`${styles.workDesktop} ${started ? styles.started : ''}`}>
        {stages.map((item, index) => (
          <li key={item.title}>
            <span>0{index + 1}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className={styles.workMobile}>
        <div className={styles.selector} aria-label="Этапы работы">
          {stages.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <span>0{index + 1}</span>
              <strong>{item.title}</strong>
              <small>{item.duration}</small>
            </button>
          ))}
        </div>
        <article className={styles.selectionCard} aria-live="polite">
          <div className={styles.cardHeading}>
            <h3>{stage.title}</h3>
            <small>{stage.duration}</small>
          </div>
          <p>{stage.description}</p>
          <Arrows
            previous={() => setActive((active + stages.length - 1) % stages.length)}
            next={() => setActive((active + 1) % stages.length)}
          />
        </article>
      </div>
    </section>
  );
}
