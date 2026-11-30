import { stages } from '@/features/bitrix/content';
import styles from './Stages.module.scss';

const mobileStages = [
  'Аналитика и стратегия',
  'Проектирование',
  'Прототип и дизайн',
  'Разработка',
  'Запуск и интеграция',
  'Поддержка и развитие',
];

export default function Stages() {
  return (
    <section className={styles.section} aria-labelledby="stages-title">
      <div className={styles.inner}>
        <h2 className={styles.title} id="stages-title">
          Этапы разработки
        </h2>
        <ol className={styles.grid}>
          {stages.map((stage, index) => (
            <li key={stage} className={styles.card}>
              <h3 className={styles.cardTitle}>
                <span className={styles.desktopCopy}>{stage}</span>
                <span className={styles.mobileCopy}>{mobileStages[index]}</span>
              </h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
