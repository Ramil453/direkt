import Image from 'next/image';
import LeadFormFields from './LeadFormFields';
import styles from './LeadForm.module.scss';

type Benefit = {
  title: string;
  description: string;
  icon?: 'check' | 'bag' | 'star' | 'clock' | 'leaf';
};

type BrandLogo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
};

type Props = {
  variant: 'tilda' | 'bitrix' | 'laravel';
  classes: Record<string, string>;
  title: string;
  lead: string;
  benefits: readonly Benefit[];
  mobileTitle: string;
  mobileLead: string;
  packageOptions: readonly string[];
  mobileVariant?: 'tilda' | 'bitrix' | 'laravel' | 'home';
  mobileIncludeEmail?: boolean;
  mobileVerificationPlaceholder?: string;
  compactFields?: boolean;
  brandLogo?: BrandLogo;
  standardAppearance?: boolean;
};

function BenefitIcon({
  icon,
  className,
}: {
  icon: NonNullable<Benefit['icon']>;
  className: string;
}) {
  return (
    <span className={className} aria-hidden="true">
      <svg
        viewBox="0 0 16 16"
        width="14"
        height="14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        {icon === 'check' && (
          <>
            <circle cx="8" cy="8" r="5.5" />
            <path d="m5.6 8.2 1.7 1.7 3.2-3.4" />
          </>
        )}
        {icon === 'bag' && (
          <>
            <rect x="3.5" y="6" width="9" height="7" rx="1.5" />
            <path d="M6 6V5a2 2 0 0 1 4 0v1" />
          </>
        )}
        {icon === 'star' && (
          <path d="m8 2.5 1.6 3.3 3.6.5-2.6 2.5.6 3.6L8 10.7l-3.2 1.7.6-3.6L2.8 6.3l3.6-.5L8 2.5Z" />
        )}
        {icon === 'clock' && (
          <>
            <circle cx="8" cy="8" r="5.5" />
            <path d="M8 4.5V8l2.5 1.5" />
          </>
        )}
        {icon === 'leaf' && (
          <>
            <path d="M13 3C7.2 3.2 4 5.3 4 9.1c0 2.2 1.5 3.9 3.6 3.9 3.2 0 5-3.5 5.4-10Z" />
            <path d="M2.5 14c2.2-3 5.1-5.3 8.6-7" />
          </>
        )}
      </svg>
    </span>
  );
}

export default function LeadForm({
  variant,
  classes: c,
  title,
  lead,
  benefits,
  mobileTitle,
  mobileLead,
  packageOptions,
  mobileVariant = 'laravel',
  mobileIncludeEmail = false,
  mobileVerificationPlaceholder,
  compactFields = false,
  brandLogo,
  standardAppearance = false,
}: Props) {
  const isLaravel = variant === 'laravel';
  const mark = brandLogo ?? {
    src: '/images/bitrix/lead-mark.png',
    alt: 'Direkt × U',
    width: 320,
    height: 160,
  };
  const mascot = (
    <Image
      className={c.mascot}
      src="/images/inka.svg"
      alt="Собачка Инка"
      width={471}
      height={455}
      sizes={
        variant === 'tilda'
          ? '(max-width: 760px) 190px, 64px'
          : variant === 'bitrix'
            ? '72px'
            : undefined
      }
    />
  );
  const brand =
    variant === 'tilda' ? (
      mascot
    ) : (
      <div className={c.brand}>
        {mascot}
        <Image
          className={c.mark}
          src={mark.src}
          alt={mark.alt}
          width={mark.width}
          height={mark.height}
          sizes={mark.sizes ?? (variant === 'bitrix' ? '110px' : undefined)}
        />
      </div>
    );

  return (
    <section
      className={c.section}
      id={isLaravel ? 'contacts' : 'request'}
      aria-label={isLaravel ? 'Старт проекта' : undefined}
      aria-labelledby={isLaravel ? undefined : 'lead-title'}
    >
      <div className={[c.inner, standardAppearance && styles.standardGrid].filter(Boolean).join(' ')}>
        <div className={c.info}>
          <h2
            className={[c.title, c.desktopOnly].filter(Boolean).join(' ')}
            id={isLaravel ? 'contact-title' : 'lead-title'}
          >
            {title}
          </h2>
          <p className={[c.lead, c.desktopOnly].filter(Boolean).join(' ')}>{lead}</p>
          <ul className={[c.benefits, c.desktopOnly].filter(Boolean).join(' ')}>
            {benefits.map((benefit) => (
              <li key={benefit.title} className={c.benefit}>
                {isLaravel ? (
                  benefit.icon ? (
                    <>
                      <BenefitIcon icon={benefit.icon} className={c.icon} />
                      <div>
                        <strong>{benefit.title}</strong>
                        <span>{benefit.description}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <strong>{benefit.title}</strong>
                      <span>{benefit.description}</span>
                    </>
                  )
                ) : (
                  <>
                    {benefit.icon && <BenefitIcon icon={benefit.icon} className={c.icon} />}
                    <div>
                      <h3>{benefit.title}</h3>
                      <p>{benefit.description}</p>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
          {brand}
        </div>
        <div className={[c.panel, standardAppearance && styles.standardPanel].filter(Boolean).join(' ')}>
          {!isLaravel && (
            <div className={c.mobileHead}>
              <h2>{mobileTitle}</h2>
              <p>{mobileLead}</p>
            </div>
          )}
          <LeadFormFields
            compact={compactFields}
            packageOptions={packageOptions}
            variant={standardAppearance && variant === 'tilda' ? 'tildaService' : variant}
            highlightPrivacy={!isLaravel}
            standardAppearance={standardAppearance}
          />
        </div>
        {isLaravel && (
          <div className={c.mobileForm}>
            <Image
              className={c.mobileMascot}
              src="/images/inka.svg"
              width={471}
              height={455}
              alt=""
            />
            <div className={[c.mobilePanel, standardAppearance && styles.standardMobilePanel].filter(Boolean).join(' ')}>
              <h2>{mobileTitle}</h2>
              <p>{mobileLead}</p>
              <LeadFormFields
                compact
                includeEmail={mobileIncludeEmail}
                variant={mobileVariant}
                verificationPlaceholder={mobileVerificationPlaceholder}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
