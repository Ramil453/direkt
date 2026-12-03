import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import { anchorLinks } from '../content';
import styles from '../page.module.scss';

function ServerMark() {
  return (
    <div className={styles.serverMark} aria-hidden="true">
      <div className={styles.serverGlow}>
        <svg viewBox="0 0 96 96" fill="none">
          <rect x="22" y="24" width="52" height="22" rx="8" fill="currentColor" />
          <rect x="22" y="52" width="52" height="22" rx="8" fill="currentColor" />
          <circle cx="61" cy="35" r="3" fill="#35105d" />
          <circle cx="68" cy="35" r="3" fill="#35105d" />
          <circle cx="61" cy="63" r="3" fill="#35105d" />
          <circle cx="68" cy="63" r="3" fill="#35105d" />
        </svg>
      </div>
    </div>
  );
}

export default function WhsHero() {
  return (
    <div className={styles.top} id="directions">
      <div className={styles.header}>
        <SiteHeader />
        <span className={styles.headerTitle}>Продукты</span>
        <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
          <Link href="/products">Продукты</Link>
          <span aria-current="page">Интеграция Битрикс 1С/24</span>
        </nav>
      </div>
      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="hero-title">
        <div className={styles.heroMain}>
          <div className={styles.heroCopy}>
            <h1 id="hero-title">Надежный хостинг и облачные решения для 1С-Битрикс</h1>
            <p>Скорость, безопасность и доступность в одном пакете!</p>
            <a className={styles.primaryButton} href="#contacts">
              Заказать сейчас
            </a>
          </div>
          <ServerMark />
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
