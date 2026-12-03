import type { Metadata } from 'next';
import LeadForm from '@/components/sections/LeadForm';
import Reviews from '@/components/sections/Reviews';
import { capabilities, contactBenefits, expertise, expertiseLead, reviews } from './content';
import AmoCRMHero from './sections/AmoCRMHero';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'amoCRM',
  description: 'Внедрение и настройка amoCRM для роста продаж и автоматизации коммуникаций.',
};

function Capabilities() {
  return (
    <section className={`${styles.container} ${styles.capabilities}`} aria-labelledby="amocrm-title">
      <h2 className={styles.sectionTitle} id="amocrm-title">
        Что такое amoCRM?
      </h2>
      <p className={styles.capabilitiesLead}>
        amoCRM — это простая и надёжная CRM-система для управления продажами, коммуникациями и
        процессами. Она помогает объединить работу отдела продаж, автоматизировать рутину и
        выстроить долгосрочные отношения с клиентами.
      </p>
      <ol className={styles.capabilityGrid}>
        {capabilities.map((capability, index) => (
          <li className={styles.capability} key={capability.title}>
            <span className={styles.capabilityNumber}>{String(index + 1).padStart(2, '0')}</span>
            <div className={styles.capabilityBody}>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <ul>
                {capability.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Expertise() {
  return (
    <section className={`${styles.container} ${styles.expertise}`} aria-labelledby="expertise-title">
      <h2 className={styles.sectionTitle} id="expertise-title">
        Экспертиза Direkt Ink в amoCRM
      </h2>
      <p className={styles.expertiseLead}>{expertiseLead}</p>
      <h2 className={`${styles.sectionTitle} ${styles.mobileExpertiseTitle}`} aria-hidden="true">
        Экспертиза Direkt Ink в amoCRM
      </h2>
      <ul className={styles.expertiseGrid}>
        {expertise.map((item) => (
          <li key={item.value}>
            <strong>{item.value}</strong>
            <span>{item.description}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function AmoCRMPage() {
  return (
    <div className={styles.page}>
      <AmoCRMHero />
      <Capabilities />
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
        mobileIncludeEmail
        brandLogo={{
          src: '/images/clients/amocrm.svg',
          alt: 'amoCRM',
          width: 120,
          height: 24,
          sizes: '150px',
        }}
      />
    </div>
  );
}
