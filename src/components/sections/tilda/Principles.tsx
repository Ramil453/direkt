import { principles } from '@/features/tilda/content';
import styles from './Principles.module.scss';

export default function Principles() {
  return (
    <section className={styles.section} aria-labelledby="principles-title">
      <div className={styles.inner}>
        <h2 className={styles.title} id="principles-title">
          Принципы:
        </h2>
        <ol className={styles.grid}>
          {principles.map((item, index) => (
            <li key={item.number} className={`${styles.card} ${index === 0 ? styles.active : ''}`}>
              <span className={styles.number}>{item.number}</span>
              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.text}>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
