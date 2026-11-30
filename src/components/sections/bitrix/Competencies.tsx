import Image from 'next/image';
import { competencies } from '@/features/bitrix/content';
import type { Competency } from '@/features/bitrix/types';
import styles from './Competencies.module.scss';

const ICONS = {
  cloud: { src: '/images/bitrix/icons/b24-cloud.png', width: 228, height: 140 },
  bitrix: { src: '/images/bitrix/icons/bitrix.png', width: 172, height: 174 },
} as const;

function CompetencyCard({ item, className = '' }: { item: Competency; className?: string }) {
  const icon = ICONS[item.icon];
  return (
    <li className={`${styles.card} ${className}`}>
      <span className={styles.icon}>
        <Image
          className={item.icon === 'cloud' ? styles.cloud : styles.bitrix}
          src={icon.src}
          alt=""
          width={icon.width}
          height={icon.height}
        />
      </span>
      <span className={styles.text}>
        <span className={styles.name}>{item.title}</span>
        {item.note && <span className={styles.note}>{item.note}</span>}
      </span>
    </li>
  );
}

export default function Competencies() {
  const mobileIndexes = [0, 1, 3, 4];
  return (
    <section className={styles.section} aria-labelledby="competencies-title">
      <div className={styles.inner}>
        <h2 className={styles.title} id="competencies-title">
          Компетенции:
        </h2>
        <ul className={styles.grid}>
          {competencies.map((item, index) => (
            <CompetencyCard
              key={`${item.title}-${index}`}
              item={item}
              className={mobileIndexes.includes(index) ? '' : styles.desktopOnly}
            />
          ))}
        </ul>
        <details className={styles.more}>
          <summary className={styles.moreButton}>
            <span className={styles.moreOpen}>Смотреть еще</span>
            <span className={styles.moreClose}>Свернуть</span>
          </summary>
          <ul className={styles.moreList}>
            {competencies.map(
              (item, index) =>
                !mobileIndexes.includes(index) && (
                  <CompetencyCard key={`${item.title}-${index}`} item={item} />
                ),
            )}
          </ul>
        </details>
      </div>
    </section>
  );
}
