import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import { anchorLinks } from '../content';
import styles from '../page.module.scss';

export default function YandexHero() {
  return (
    <div className={styles.top} id="directions">
      <div className={styles.header}>
        <SiteHeader />
        <span className={styles.headerTitle}>Продукты</span>
        <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
          <Link href="/products">Продукты</Link>
          <span aria-current="page">Яндекс</span>
        </nav>
      </div>
      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="hero-title">
        <div className={styles.heroMain}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>Яндекс</span>
            <h1 id="hero-title">Умные технологии для вашего бизнеса</h1>
            <p>
              Реклама, аналитика, облачные решения и сервисы, которые помогают расти и
              развиваться!
            </p>
            <a className={styles.primaryButton} href="#contacts">
              Подключить
            </a>
          </div>
          <div className={styles.heroMark} aria-hidden="true">
            <span>Я</span>
          </div>
        </div>
        <nav className={styles.anchorNav} aria-label="Навигация по странице">
          {anchorLinks.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </section>
    </div>
  );
}
