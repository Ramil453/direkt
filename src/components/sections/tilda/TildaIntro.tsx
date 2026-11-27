import Image from 'next/image';
import SiteHeader from '@/components/layout/SiteHeader';
import DirectionsNav from './DirectionsNav';
import { apps, directions, mobileCopy, technologies, tiers } from '@/features/tilda/content';
import styles from './TildaIntro.module.scss';

export default function TildaIntro() {
  return (
    <div className={styles.hero}>
      <Image
        className={styles.blob}
        src="/images/tilda/blob-hero.webp"
        alt=""
        width={482}
        height={597}
        sizes="260px"
      />

      <div className={styles.top}>
        <div className={styles.headerWrap}>
          <SiteHeader />
        </div>
        <DirectionsNav directions={directions} technologies={technologies} />
      </div>

      <section className={styles.intro} aria-labelledby="tilda-title">
        <div className={styles.inner}>
          <span className={styles.rule} aria-hidden="true" />
          <h1 className={styles.title} id="tilda-title">
            Проектируем и выпускаем цифровые системы для бизнеса
          </h1>
          <p className={styles.lead}>
            Поможем с запуском продуктов любой сложности: от быстрых проектов для старта до
            сложных систем с интеграциями и стратегией развития.
          </p>
          <p className={styles.leadNote}>{mobileCopy.leadNote}</p>

          <ul className={styles.tiers}>
            {tiers.map((tier) => (
              <li
                key={tier.title}
                className={`${styles.tier} ${tier.featured ? styles.tierFeatured : ''}`}
              >
                <h2 className={styles.tierTitle}>{tier.title}</h2>
                <p className={styles.tierText}>{tier.description}</p>
              </li>
            ))}
          </ul>

          <div className={styles.apps}>
            {apps.map((app) => (
              <div key={app.title} className={styles.app}>
                <h2 className={styles.appTitle}>{app.title}</h2>
                <p className={styles.appText}>{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
