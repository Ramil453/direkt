type Pack = {
  id: string;
  title: string;
  description: string;
  features?: readonly string[];
  price?: string;
  mobilePrice?: string;
  highlighted?: boolean;
  action: { label: string; href: string };
  mobileAction?: { label: string; href: string };
  details?: { about: string; term: string; result: string };
};

type Props = {
  title: string;
  mobileTitle?: string;
  lead: string;
  packs: readonly Pack[];
  classes: Record<string, string>;
  expandableMobileFeatures?: boolean;
};

export default function Pricing({
  title,
  mobileTitle,
  lead,
  packs,
  classes: c,
  expandableMobileFeatures,
}: Props) {
  return (
    <section className={c.section} aria-labelledby="pricing-title">
      <div className={c.inner}>
        <h2 className={c.title} id="pricing-title">
          {mobileTitle ? (
            <>
              <span className={c.desktopTitle}>{title}</span>
              <span className={c.mobileTitle}>{mobileTitle}</span>
            </>
          ) : (
            title
          )}
        </h2>
        <p className={c.lead}>{lead}</p>
        <div className={c.grid}>
          {packs.map((pack) => (
            <article key={pack.id} className={`${c.card} ${pack.highlighted ? c.highlighted : ''}`}>
              <h3 className={c.cardTitle}>{pack.title}</h3>
              <p className={c.mobileDescription}>{pack.description}</p>
              {pack.details && (
                <details className={c.details} open>
                  <summary className={c.summary}>
                    <span>Подробнее</span>
                    <span className={c.close} aria-hidden="true" />
                  </summary>
                  <div className={c.detailsBody}>
                    <h4>О пакете:</h4>
                    <p>{pack.details.about}</p>
                    <h4>Срок:</h4>
                    <p>{pack.details.term}</p>
                    <h4>Результат:</h4>
                    <p>{pack.details.result}</p>
                  </div>
                </details>
              )}
              {pack.features && (
                <>
                  <ul
                    className={`${c.features ?? ''} ${expandableMobileFeatures ? c.desktopFeatures : ''}`}
                  >
                    {pack.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  {expandableMobileFeatures && (
                    <details className={c.mobileFeatures}>
                      <summary>Состав пакета</summary>
                      <ul className={c.features}>
                        {pack.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                </>
              )}
              <div className={c.footer}>
                {pack.price && (
                  <p className={`${c.price ?? ''} ${pack.mobilePrice ? c.desktopOnly : ''}`}>
                    {pack.price}
                  </p>
                )}
                {pack.mobilePrice && (
                  <p className={`${c.price} ${c.mobileOnly}`}>{pack.mobilePrice}</p>
                )}
                <a
                  className={`${c.action} ${pack.mobileAction ? c.desktopOnly : ''}`}
                  href={pack.action.href}
                >
                  {pack.action.label}
                </a>
                {pack.mobileAction && (
                  <a className={`${c.action} ${c.mobileOnlyGrid}`} href={pack.mobileAction.href}>
                    {pack.mobileAction.label}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
