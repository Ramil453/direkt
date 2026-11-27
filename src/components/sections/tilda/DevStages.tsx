import { stages } from '@/features/tilda/content';
import styles from './DevStages.module.scss';

export default function DevStages() {
  return (
    <section className={styles.section} aria-labelledby="stages-title">
      <div className={styles.inner}>
        <h2 className={styles.title} id="stages-title">
          Этапы разработки
        </h2>
        <ol className={styles.grid}>
          {stages.map((stage, index) => (
            <li key={stage.title} className={`${styles.card} ${index === 0 ? styles.active : ''}`}>
              <h3 className={styles.cardTitle}>
                {stage.mobileTitle ? (
                  <>
                    <span className={styles.desktopOnly}>{stage.title}</span>
                    <span className={styles.mobileOnly}>{stage.mobileTitle}</span>
                  </>
                ) : (
                  stage.title
                )}
              </h3>
              {stage.description && <p className={styles.text}>{stage.description}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
