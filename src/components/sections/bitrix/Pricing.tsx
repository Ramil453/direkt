import { packs, pricing } from '@/features/bitrix/content';
import styles from './Pricing.module.scss';

export default function Pricing() {
  return (
    <section className={styles.section} aria-labelledby="pricing-title">
      <div className={styles.inner}>
        <h2 className={styles.title} id="pricing-title">
          {pricing.title}
        </h2>
        <p className={styles.lead}>{pricing.lead}</p>
        <div className={styles.grid}>
          {packs.map((pack) => (
            <article
              key={pack.id}
              className={`${styles.card} ${pack.highlighted ? styles.highlighted : ''}`}
            >
              <h3 className={styles.cardTitle}>{pack.title}</h3>
              <p className={styles.mobileDescription}>{pack.mobileDescription}</p>
              <ul className={`${styles.features} ${styles.desktopFeatures}`}>
                {pack.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <details className={styles.mobileFeatures}>
                <summary>Состав пакета</summary>
                <ul className={styles.features}>
                  {pack.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </details>
              <div className={styles.footer}>
                <p className={styles.price}>{pack.price}</p>
                <a className={styles.action} href="#request">
                  Подробнее
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
