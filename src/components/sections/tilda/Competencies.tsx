import Image from 'next/image';
import { competencies, partnerBadges } from '@/features/tilda/content';
import ShowMore from '../ShowMore';
import styles from './Competencies.module.scss';

export default function Competencies() {
  return (
    <section className={styles.section} aria-labelledby="competencies-title">
      <div className={styles.inner}>
        <h2 className={styles.title} id="competencies-title">
          Компетенции:
        </h2>

        <ul className={`${styles.grid} ${styles.desktopOnly}`}>
          {competencies.map((item) => (
            <li key={item} className={styles.card}>
              {item}
            </li>
          ))}
        </ul>

        {/* Мобильный макет: бейджи партнёрских статусов и «Смотреть еще» */}
        <div className={styles.mobileBlock}>
          <ul className={styles.badges}>
            {partnerBadges.map((badge, index) => (
              <li key={`${badge.name}-${index}`} className={styles.badge}>
                <Image
                  className={styles.badgeLogo}
                  src={badge.logo}
                  alt=""
                  width={badge.width}
                  height={badge.height}
                />
                <span className={styles.badgeName}>{badge.name}</span>
                {badge.note && <span className={styles.badgeNote}>{badge.note}</span>}
              </li>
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
            {competencies.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ShowMore>
        </div>
      </div>
    </section>
  );
}
