import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import styles from '../page.module.scss';

export default function SupportHero() {
  return (
    <div className={styles.top} id="directions">
      <div className={styles.header}>
        <SiteHeader />
        <span className={styles.headerTitle}>Продукты</span>
        <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
          <Link href="/products">Продукты</Link>
          <span aria-current="page">Техподдержка</span>
        </nav>
      </div>
      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <span className={styles.promotion}>Акция</span>
          <h1 id="hero-title">
            Техническая поддержка и сопровождение проектов на платформе 1С-Битрикс24
          </h1>
          <p className={styles.heroLead}>Бесплатная диагностика и 10% скидка на первый месяц.</p>
          <ul className={styles.heroDetails}>
            <li>
              Бесплатную диагностику вашего проекта на Битрикс — анализ производительности,
              возможных ошибок, уязвимостей и рекомендаций по оптимизации.
            </li>
            <li>Скидку 10% на первый месяц технической поддержки от наших специалистов.</li>
          </ul>
          <a className={styles.button} href="#contacts">Оставить заявку</a>
        </div>
        <div className={styles.heroVisual} aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none">
            <path d="M32 5 54 14v15c0 14-9 24-22 30C19 53 10 43 10 29V14L32 5Z" fill="currentColor" />
            <path d="M32 13v37c9-5 15-12 15-21V19L32 13Z" fill="#12112b" />
          </svg>
        </div>
      </section>
    </div>
  );
}
