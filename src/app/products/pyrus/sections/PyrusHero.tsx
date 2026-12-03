import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import { heroHighlights } from '../content';
import styles from '../page.module.scss';

function HighlightIcon({ icon }: { icon: (typeof heroHighlights)[number]['icon'] }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {icon === 'cube' && (
        <path
          d="m16 3 11 6.5v13L16 29 5 22.5v-13L16 3Zm0 0v13m11-6.5-11 6.5m0 0L5 9.5"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      )}
      {icon === 'integration' && (
        <>
          <path
            d="M7 11a9.5 9.5 0 0 1 16-4l2 2m0 0V4m0 5h-5M25 21a9.5 9.5 0 0 1-16 4l-2-2m0 0v5m0-5h5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="2" />
        </>
      )}
      {icon === 'support' && (
        <>
          <path
            d="M5 17v-2a11 11 0 0 1 22 0v2m-22 0v5h5v-9H5m22 4v5h-5v-9h5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path d="M22 25c-1.2 1.4-3 2-6 2" stroke="currentColor" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export default function PyrusHero() {
  return (
    <div className={styles.top}>
      <div className={styles.header}>
        <SiteHeader />
        <span className={styles.headerTitle}>Продукты</span>
        <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
          <Link href="/products">Продукты</Link>
          <span aria-current="page">Pyrus</span>
        </nav>
      </div>
      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <div className={styles.heroRule} />
          <h1 id="hero-title">Pyrus помогает бизнесу управлять процессами</h1>
          <p>Единая low-code платформа для задач, обращений, документов и бизнес-процессов</p>
          <ul className={styles.heroHighlights}>
            {heroHighlights.map((item) => (
              <li key={item.title}>
                <span className={styles.highlightIcon}>
                  <HighlightIcon icon={item.icon} />
                </span>
                <h2>{item.title}</h2>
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
        <div className={styles.heroVisual}>
          <Image
            className={styles.heroImage}
            src="/images/products/pyrus-hero.svg"
            alt="Интерфейс Pyrus на экране планшета"
            width={695}
            height={616}
            sizes="(max-width: 900px) 78vw, 40vw"
            loading="eager"
            unoptimized
          />
        </div>
      </section>
    </div>
  );
}
