import { why, whyCards } from '@/features/bitrix/content';
import styles from './WhyBitrix.module.scss';

export default function WhyBitrix() {
  return (
    <section className={styles.section} aria-labelledby="why-title">
      <div className={styles.inner}>
        <h2 className={styles.title} id="why-title">
          {why.title}
        </h2>
        <p className={styles.lead}>{why.lead}</p>
        <ol className={styles.grid}>
          {whyCards.map((card, index) => (
            <li key={card.number} className={`${styles.card} ${index === 0 ? styles.active : ''}`}>
              <span className={styles.number}>{card.number}</span>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.text}>{card.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
