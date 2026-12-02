import Image from 'next/image';
import { competencies } from '@/features/bitrix/content';
import type { Competency } from '@/features/bitrix/types';
import ShowMore from './ShowMore';
import styles from './bitrix/Competencies.module.scss';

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

export default function Competencies({
  items = competencies,
  mobileIndexes = [0, 1, 3, 4],
  titleId = 'competencies-title',
}: {
  items?: readonly Competency[];
  mobileIndexes?: readonly number[];
  titleId?: string;
} = {}) {
  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <div className={styles.inner}>
        <h2 className={styles.title} id={titleId}>
          Компетенции:
        </h2>
        <ul className={styles.grid}>
          {items.map((item, index) => (
            <CompetencyCard
              key={`${item.title}-${index}`}
              item={item}
              className={mobileIndexes.includes(index) ? '' : styles.desktopOnly}
            />
          ))}
        </ul>
        <ShowMore
          classes={{
            more: styles.more,
            button: styles.moreButton,
            open: styles.moreOpen,
            close: styles.moreClose,
            list: styles.moreList,
          }}
        >
          {items.map(
            (item, index) =>
              !mobileIndexes.includes(index) && (
                <CompetencyCard key={`${item.title}-${index}`} item={item} />
              ),
          )}
        </ShowMore>
      </div>
    </section>
  );
}
