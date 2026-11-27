import { packs } from '@/features/tilda/content';
import type { Pack } from '@/features/tilda/types';
import styles from './Pricing.module.scss';

function PackCard({ pack }: { pack: Pack }) {
  const { details } = pack;

  return (
    <article className={`${styles.card} ${pack.highlighted ? styles.highlighted : ''}`}>
      <h3 className={styles.cardTitle}>{pack.title}</h3>

      {/* Мобильный макет: краткое описание вместо перечня возможностей */}
      <p className={styles.mobileText}>{pack.mobile.description}</p>

      {details && (
        <details className={styles.details} open>
          <summary className={styles.summary}>
            <span>Подробнее</span>
            <span className={styles.close} aria-hidden="true" />
          </summary>
          <div className={styles.detailsBody}>
            <h4>О пакете:</h4>
            <p>{details.about}</p>
            <h4>Срок:</h4>
            <p>{details.term}</p>
            <h4>Результат:</h4>
            <p>{details.result}</p>
          </div>
        </details>
      )}

      {pack.features && (
        <ul className={styles.features}>
          {pack.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      )}

      <div className={styles.footer}>
        {pack.price && <p className={`${styles.price} ${styles.desktopOnly}`}>{pack.price}</p>}
        <p className={`${styles.price} ${styles.mobileOnly}`}>{pack.mobile.price}</p>
        <a className={`${styles.action} ${styles.desktopOnly}`} href={pack.action.href}>
          {pack.action.label}
        </a>
        <a className={`${styles.action} ${styles.mobileOnlyGrid}`} href="#compare">
          {pack.mobile.actionLabel}
        </a>
      </div>
    </article>
  );
}

export default function Pricing() {
  return (
    <section className={styles.section} aria-labelledby="pricing-title">
      <div className={styles.inner}>
        <h2 className={styles.title} id="pricing-title">
          Разработка сайта: цена изготовления, стоимость услуг
        </h2>
        <p className={styles.lead}>
          Стоимость работы рассчитывается индивидуально для каждого заказчика и зависит от
          сложности проекта и выбранного пакета услуг:
        </p>
        <div className={styles.grid}>
          {packs.map((pack) => (
            <PackCard key={pack.id} pack={pack} />
          ))}
        </div>
      </div>
    </section>
  );
}
