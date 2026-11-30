import styles from './CompareBar.module.scss';

// В макете страницы показана только свёрнутая плашка, без таблицы сравнения.
// Содержимое не выдумываем: блок статичный.
export default function CompareBar() {
  return (
    <section className={styles.section} id="compare" aria-labelledby="compare-title">
      <div className={styles.inner}>
        <div className={styles.bar}>
          <h2 className={styles.title} id="compare-title">
            Сравнить пакеты
          </h2>
          <svg
            className={styles.arrows}
            viewBox="0 0 60 26"
            width="60"
            height="26"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="m3 2 10 11L3 24M23 2l10 11-10 11M43 2l10 11-10 11" />
          </svg>
        </div>
      </div>
    </section>
  );
}
