'use client';

import Image, { type StaticImageData } from 'next/image';
import { useState } from 'react';
import styles from './art-service.module.scss';

export type Work = {
  id: string;
  title: string;
  category: string;
  direction: string;
  image: StaticImageData;
};

export type Stage = {
  title: string;
  duration: string;
  description?: string;
  mobileDescription?: string;
  items?: string[];
  mobileItems?: string[];
  result?: string;
  mobileResult?: string;
};

const filters = ['Все', 'Айдентика', 'Бренд', 'Дизайн-система', 'Битрикс24'];

export function ArtServiceWorks({ works, mobileWorks }: { works: Work[]; mobileWorks: Work[] }) {
  const [filter, setFilter] = useState('Все');
  const [expanded, setExpanded] = useState(false);
  const matches = (item: Work) => filter === 'Все' || item.category === filter;
  const unique = (items: Work[]) => items.filter((item, index) => items.findIndex((other) => other.id === item.id) === index);
  const desktop = unique(expanded || filter !== 'Все' ? [...works, ...mobileWorks] : works).filter(matches);
  const mobile = unique(expanded || filter !== 'Все' ? [...mobileWorks, ...works] : mobileWorks).filter(matches);
  const hasDesktopMore = mobileWorks.some((item) => !works.some((work) => work.id === item.id));
  const hasMobileMore = works.some((item) => !mobileWorks.some((work) => work.id === item.id));

  function cards(items: Work[]) {
    return items.length ? items.map((item) => (
      <article className={styles.workCard} key={item.id}>
        <Image src={item.image} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" />
        <div className={styles.workTags}><span>{item.direction}</span><span>{item.category}</span></div>
        <h3>{item.title}</h3>
      </article>
    )) : <p className={styles.empty}>Работ в этой категории пока нет.</p>;
  }

  return <section className={`${styles.container} ${styles.works}`} id="works">
    <h2>Работы</h2>
    <div className={styles.filters} aria-label="Фильтр работ">
      {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
    </div>
    <label className={styles.mobileFilter}> <span className={styles.srOnly}>Фильтр работ</span>
      <select value={filter} onChange={(event) => setFilter(event.target.value)}>{filters.map((item) => <option key={item}>{item}</option>)}</select>
    </label>
    <div className={`${styles.workGrid} ${styles.desktopWorks}`}>{cards(desktop)}</div>
    <div className={`${styles.workGrid} ${styles.mobileWorks}`}>{cards(mobile)}</div>
    {filter === 'Все' && (hasDesktopMore || hasMobileMore) && <button className={`${styles.moreWorks} ${!hasDesktopMore ? styles.mobileOnly : !hasMobileMore ? styles.desktopOnly : ''}`} type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
      <span className={styles.desktopMore}>{expanded ? 'Свернуть' : 'Показать ещё'}</span>
      <span className={styles.mobileMore} aria-hidden="true">{expanded ? '⌃' : '⌄'}</span>
      <span className={styles.srOnly}>{expanded ? 'Свернуть работы' : 'Показать ещё работы'}</span>
    </button>}
  </section>;
}

export function ArtServiceStages({ stages, title }: { stages: Stage[]; title?: string }) {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  return <section className={`${styles.container} ${styles.stages}`} aria-labelledby="art-stages-title">
    <h2 id="art-stages-title">{title ?? <><span className={styles.desktopOnly}>Этапы разработки айдентики</span><span className={styles.mobileOnly}>Этапы разработки сайта</span></>}</h2>
    <ol className={styles.stageList}>
      {stages.map((item, index) => <li key={item.title}>
        <button type="button" aria-pressed={index === active} onClick={() => setActive(index)} aria-controls="art-stage-detail">
          <span>0{index + 1}</span><strong>{item.title}</strong><small>{item.duration}</small>
        </button>
      </li>)}
    </ol>
    <article className={styles.stageDetail} id="art-stage-detail" aria-live="polite">
      <div className={styles.stageHeading}><span>0{active + 1}</span><div><h3>{stage.title}</h3><small>{stage.duration}</small></div></div>
      {stage.description && <div className={styles.stageBody}>
        <p><span className={styles.desktopOnly}>{stage.description}</span><span className={styles.mobileOnly}>{stage.mobileDescription}</span></p>
        <ul className={styles.desktopOnly}>{stage.items?.map((item) => <li key={item}>{item}</li>)}</ul>
        <ul className={styles.mobileOnly}>{stage.mobileItems?.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>}
      {stage.result && <p className={styles.stageResult}>Результат: <span className={styles.desktopOnly}>{stage.result}</span><span className={styles.mobileOnly}>{stage.mobileResult}</span></p>}
      <div className={styles.stageArrows}>
        <button type="button" aria-label="Предыдущий этап" onClick={() => setActive((active + stages.length - 1) % stages.length)}>←</button>
        <button type="button" aria-label="Следующий этап" onClick={() => setActive((active + 1) % stages.length)}>→</button>
      </div>
    </article>
  </section>;
}
