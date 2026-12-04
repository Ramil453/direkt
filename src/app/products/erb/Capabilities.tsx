'use client';

import { useState } from 'react';
import { features } from './content';
import styles from './page.module.scss';

export default function Capabilities() {
  const [selected, setSelected] = useState<number | null>(0);
  const [more, setMore] = useState(false);

  return (
    <section className={`${styles.content} ${styles.capabilities}`} id="capabilities" aria-labelledby="capabilities-title">
      <p className={styles.label}>Возможности</p>
      <h2 className={styles.sectionTitle} id="capabilities-title">Возможности Битрикс24</h2>
      {features.map((group, index) => (
        <section className={`${styles.featureGroup} ${selected === index ? styles.groupOpen : ''}`} id={group.id} key={group.id} aria-labelledby={`${group.id}-title`}>
          <h3 className={styles.mobileGroupHeading}>
            <button type="button" aria-expanded={selected === index} aria-controls={`${group.id}-content`} onClick={() => setSelected(selected === index ? null : index)}>
              {index === 0 ? 'Возможности Битрикс24' : group.title}
            </button>
          </h3>
          <div className={styles.groupBody} id={`${group.id}-content`}>
            <div className={`${styles.groupIntro} ${index === 0 && !more ? styles.mobileHiddenIntro : ''}`}>
              <h3 id={`${group.id}-title`}>{group.title}</h3>
              <p>{group.description}</p>
              {'additional' in group && <p>{group.additional}</p>}
              <a className={styles.outlineButton} href="#contacts">Оставить заявку</a>
            </div>
            <ul className={`${styles.cardGrid} ${index === 0 && more ? styles.showAll : ''}`} id={`${group.id}-cards`}>
              {group.cards.map((card, cardIndex) => (
                <li className={index === 0 && cardIndex >= 4 ? styles.moreCard : undefined} key={card.title}>
                  <h4>{card.title}</h4><p>{card.description}</p>
                </li>
              ))}
            </ul>
            {index === 0 && (
              <button type="button" className={styles.moreButton} aria-expanded={more} aria-controls={`${group.id}-cards`} onClick={() => setMore(!more)}>
                {more ? 'Свернуть' : 'Узнать больше'}
              </button>
            )}
          </div>
        </section>
      ))}
    </section>
  );
}
