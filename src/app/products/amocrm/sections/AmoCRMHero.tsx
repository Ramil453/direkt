import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import { heroHighlights } from '../content';
import styles from '../page.module.scss';

function HighlightIcon({ icon }: { icon: (typeof heroHighlights)[number]['icon'] }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {icon === 'check' && (
        <>
          <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2" />
          <path d="m11 16 3.2 3.2L21 12" stroke="currentColor" strokeWidth="2" />
        </>
      )}
      {icon === 'lightning' && (
        <path
          d="M17.5 3 8 17h7l-.5 12L24 14h-7l.5-11Z"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      )}
      {icon === 'cube' && (
        <path
          d="m16 3 11 6.5v13L16 29 5 22.5v-13L16 3Zm0 0v13m11-6.5-11 6.5m0 0L5 9.5"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      )}
    </svg>
  );
}

function AmoCRMVisual() {
  return (
    <div className={styles.heroVisual}>
      <Image
        className={styles.heroImage}
        src="/images/products/amocrm-hero.svg"
        alt="Интерфейс amoCRM на экране планшета"
        width={695}
        height={616}
        sizes="(max-width: 900px) 78vw, 40vw"
        loading="eager"
        style={{ width: '100%', height: 'auto' }}
        unoptimized
      />
    </div>
  );
}

export default function AmoCRMHero() {
  return (
    <div className={styles.top}>
      <div className={styles.header}>
        <SiteHeader />
        <span className={styles.headerTitle}>Продукты</span>
        <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
          <Link href="/products">Продукты</Link>
          <span aria-current="page">amoCRM</span>
        </nav>
      </div>
      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <div className={styles.heroRule} />
          <h1 id="hero-title">amoCRM помогает продавать больше</h1>
          <p>
            Внедряем и настраиваем amoCRM под задачи вашего бизнеса. Помогаем выстроить воронки
            продаж, автоматизировать коммуникации и увеличить конверсию.
          </p>
          <ul className={styles.heroHighlights}>
            {heroHighlights.map((item) => (
              <li key={item.title}>
                <span className={styles.highlightIcon}>
                  <HighlightIcon icon={item.icon} />
                </span>
                <h2>{item.title}</h2>
                <span>{item.description}</span>
              </li>
            ))}
          </ul>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#contacts">
              Обсудить внедрение
            </a>
            <Link className={styles.secondaryButton} href="/#works">
              Смотреть кейсы
            </Link>
          </div>
        </div>
        <AmoCRMVisual />
      </section>
    </div>
  );
}
