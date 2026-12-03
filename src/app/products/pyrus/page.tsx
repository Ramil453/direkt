import type { Metadata } from 'next';
import LeadForm from '@/components/sections/LeadForm';
import Reviews from '@/components/sections/Reviews';
import {
  capabilities,
  capabilitiesLead,
  contactBenefits,
  expertise,
  hostingLead,
  hostingOptions,
  reviews,
} from './content';
import PyrusHero from './sections/PyrusHero';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Pyrus',
  description: 'Внедрение и настройка Pyrus для автоматизации бизнес-процессов.',
};

function Capabilities() {
  return (
    <section className={`${styles.container} ${styles.capabilities}`} aria-labelledby="pyrus-title">
      <h2 className={styles.sectionTitle} id="pyrus-title">
        Что такое Pyrus?
      </h2>
      <p className={styles.capabilitiesLead}>{capabilitiesLead}</p>
      <ol className={styles.capabilityGrid}>
        {capabilities.map((capability, index) => (
          <li className={styles.capability} key={capability.title}>
            <div className={styles.capabilityHeading}>
              <span className={styles.capabilityNumber}>{String(index + 1).padStart(2, '0')}</span>
              <h3>{capability.title}</h3>
            </div>
            <p>{capability.description}</p>
            <ul>
              {capability.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Hosting() {
  return (
    <section
      className={`${styles.container} ${styles.hosting}`}
      aria-labelledby="hosting-title"
    >
      <h2 className={styles.sectionTitle} id="hosting-title">
        Работает в облаке и на ваших серверах
      </h2>
      <p className={styles.hostingLead}>{hostingLead}</p>
      <ul className={styles.hostingOptions}>
        {hostingOptions.map((option) => (
          <li key={option.title}>
            <h3>{option.title}</h3>
            <p>{option.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ExpertiseIcon({ icon }: { icon: (typeof expertise)[number]['icon'] }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {icon === 'partner' && (
        <>
          <path
            d="m3 13 5-5 7 2 3-2 11 4-8 9a3 3 0 0 1-4 .2l-5-3m2-10 5 4a2.5 2.5 0 0 1-3.5 3.5l-3.8-2.8"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path d="m3 13 5 7m21-6-5 7" stroke="currentColor" strokeWidth="2" />
        </>
      )}
      {icon === 'process' && (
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
            d="M6 10h19m0 0-5-5m5 5-5 5M26 22H7m0 0 5-5m-5 5 5 5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path d="M9 10v12m14-12v12" stroke="currentColor" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

function Expertise() {
  return (
    <section className={`${styles.container} ${styles.expertise}`} aria-labelledby="expertise-title">
      <h2 className={styles.sectionTitle} id="expertise-title">
        Экспертиза Direkt Ink в Pyrus
      </h2>
      <ul className={styles.expertiseList}>
        {expertise.map((item) => (
          <li key={item.title}>
            <span className={styles.expertiseIcon}>
              <ExpertiseIcon icon={item.icon} />
            </span>
            <span>{item.title}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function PyrusPage() {
  return (
    <div className={styles.page}>
      <PyrusHero />
      <Capabilities />
      <Hosting />
      <Expertise />
      <Reviews
        reviews={reviews}
        semanticAuthor
        classes={{
          section: styles.reviewsSection,
          inner: styles.container,
          title: styles.sectionTitle,
          grid: styles.reviews,
          card: styles.review,
          figure: styles.reviewFigure,
          featured: styles.reviewFeatured,
          desktopOnly: styles.extraReview,
          tag: styles.reviewTag,
          quote: styles.reviewQuote,
          text: styles.reviewText,
          author: styles.reviewAuthor,
          name: styles.reviewName,
          role: styles.reviewRole,
          avatar: styles.reviewAvatar,
          logo: styles.reviewLogo,
          more: styles.moreReviews,
          moreButton: styles.moreReviewsButton,
          moreOpen: styles.openLabel,
          moreClose: styles.closeLabel,
          moreList: styles.moreList,
        }}
      />
      <LeadForm
        variant="laravel"
        classes={{
          section: `${styles.container} ${styles.contact}`,
          inner: styles.contactInner,
          info: styles.contactInfo,
          benefits: styles.contactBenefits,
          icon: styles.contactBenefitIcon,
          brand: styles.contactBrand,
          mascot: styles.contactMascot,
          mark: styles.contactMark,
          panel: styles.desktopForm,
          mobileForm: styles.mobileContact,
          mobileMascot: styles.mobileMascot,
          mobilePanel: styles.mobileFormPanel,
        }}
        title="Расскажите о вашем проекте"
        lead="Заполните форму — свяжемся в течение одного рабочего дня и предложим решение под ваши задачи."
        benefits={contactBenefits}
        mobileTitle="Старт проекта"
        mobileLead="Любим интересные, сложные проекты и собачек!"
        packageOptions={[]}
        mobileVariant="home"
        mobileIncludeEmail={false}
        mobileVerificationPlaceholder="Яндекс капча тут"
        brandLogo={{
          src: '/images/clients/pyrus.svg',
          alt: 'Pyrus',
          width: 264,
          height: 88,
          sizes: '150px',
        }}
      />
    </div>
  );
}
