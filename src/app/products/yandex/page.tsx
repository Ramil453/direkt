import type { Metadata } from 'next';
import Image from 'next/image';
import LeadForm from '@/components/sections/LeadForm';
import {
  aboutBenefits,
  businessServices,
  connectionSteps,
  directServices,
  yandex360Capabilities,
  yandex360Plans,
} from './content';
import YandexHero from './sections/YandexHero';
import styles from './page.module.scss';

type ServiceIconName =
  | (typeof aboutBenefits)[number]['icon']
  | (typeof yandex360Capabilities)[number]['icon']
  | (typeof directServices)[number]['icon']
  | (typeof businessServices)[number]['icon'];

export const metadata: Metadata = {
  title: 'Яндекс для бизнеса',
  description: 'Подключение и настройка сервисов Яндекса для бизнеса.',
};

function ServiceIcon({ name }: { name: ServiceIconName }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {name === 'shield' && (
        <path
          d="M16 3 27 7v8c0 7-4.8 11.6-11 14-6.2-2.4-11-7-11-14V7l11-4Z"
          fill="currentColor"
        />
      )}
      {name === 'support' && (
        <>
          <path
            d="M16 14c-3.1-5.3-9.5-2.7-8.5 2.2.7 3.5 8.5 8 8.5 8s7.8-4.5 8.5-8C25.5 11.3 19.1 8.7 16 14Z"
            fill="currentColor"
          />
          <path d="M3 27c4-5.5 8.3-6 13-1 4.7-5 9-4.5 13 1" stroke="currentColor" strokeWidth="2" />
        </>
      )}
      {name === 'layers' && (
        <path
          d="m16 3 13 7-13 7L3 10l13-7Zm-13 12 13 7 13-7M3 20l13 7 13-7"
          fill="currentColor"
        />
      )}
      {name === 'chat' && (
        <>
          <path d="M5 6h22v15H15l-7 5v-5H5V6Z" stroke="currentColor" strokeWidth="2" />
          <path d="M10 12h12m-12 4h8" stroke="currentColor" strokeWidth="2" />
        </>
      )}
      {name === 'storage' && (
        <>
          <path d="M5 5h22v6H5zM5 14h22v13H5z" stroke="currentColor" strokeWidth="2" />
          <path d="M9 8h1m-1 10h14m-14 4h9" stroke="currentColor" strokeWidth="2" />
        </>
      )}
      {name === 'workflow' && (
        <>
          <circle cx="7" cy="8" r="3" stroke="currentColor" strokeWidth="2" />
          <circle cx="25" cy="8" r="3" stroke="currentColor" strokeWidth="2" />
          <circle cx="16" cy="24" r="3" stroke="currentColor" strokeWidth="2" />
          <path d="M10 8h12m1 3-5 10m-4 0L9 11" stroke="currentColor" strokeWidth="2" />
        </>
      )}
      {name === 'megaphone' && (
        <>
          <path d="m4 14 18-7v18L4 18v-4Z" stroke="currentColor" strokeWidth="2" />
          <path d="m8 19 3 8h5l-3-6m9-11 5-3m-5 8h6m-6 4 5 3" stroke="currentColor" strokeWidth="2" />
        </>
      )}
      {name === 'integration' && (
        <>
          <path d="M13 8h-3a6 6 0 0 0 0 12h4m-1-8h8a4 4 0 0 1 0 8h-3m-8-4h10" stroke="currentColor" strokeWidth="2" />
          <circle cx="10" cy="14" r="2" fill="currentColor" />
          <circle cx="22" cy="14" r="2" fill="currentColor" />
        </>
      )}
      {name === 'sparkles' && (
        <>
          <path d="m18 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" fill="currentColor" />
          <path d="m7 15 1.5 4.5L13 21l-4.5 1.5L7 27l-1.5-4.5L1 21l4.5-1.5L7 15Zm17 2 1.3 3.7L29 22l-3.7 1.3L24 27l-1.3-3.7L19 22l3.7-1.3L24 17Z" fill="currentColor" />
        </>
      )}
      {name === 'coins' && (
        <>
          <ellipse cx="14" cy="8" rx="10" ry="4" fill="currentColor" />
          <path d="M4 8v5c0 2.2 4.5 4 10 4 1.2 0 2.3-.1 3.3-.3M4 14v5c0 2.2 4.5 4 10 4 .8 0 1.6 0 2.3-.1M20 14c0-2.2 3.6-4 8-4m-8 4v5c0 2.2 3.6 4 8 4v-9m-8 5c0 2.2 3.6 4 8 4"
            stroke="currentColor"
            strokeWidth="2"
          />
        </>
      )}
      {name === 'chart' && (
        <>
          <path d="M5 5v22h23" stroke="currentColor" strokeWidth="2" />
          <path d="m9 20 6-7 5 4 8-9" stroke="currentColor" strokeWidth="2.5" />
        </>
      )}
      {name === 'ad' && (
        <>
          <rect x="3" y="6" width="26" height="20" rx="3" fill="currentColor" />
          <path d="m8 20 4-9 4 9m-6.5-3h5m5-5v8m3-8v8" stroke="#151a25" strokeWidth="2" />
        </>
      )}
      {name === 'map' && (
        <>
          <path d="m3 8 8-4 10 4 8-4v20l-8 4-10-4-8 4V8Z" fill="currentColor" />
          <path d="M11 4v20m10-16v20" stroke="#151a25" strokeWidth="2" />
          <path d="M21 11a3 3 0 1 0-6 0c0 2.3 3 6 3 6s3-3.7 3-6Z" fill="#151a25" />
        </>
      )}
    </svg>
  );
}

function About() {
  return (
    <section className={`${styles.container} ${styles.about}`} id="about" aria-labelledby="about-title">
      <h2 className={styles.sectionLabel} id="about-title">
        О нас
      </h2>
      <p className={styles.aboutCopy}>
        В мире, где каждый клиент важен, эффективное взаимодействие с ними становится ключом к
        успеху. Компания Direkt Ink предлагает вам уникальное решение — интеграцию с Яндекс. Мы
        поможем вам создать мощный инструмент для управления вашего бизнеса, который обеспечит:
      </p>
      <ul className={styles.aboutBenefits}>
        {aboutBenefits.map((benefit) => (
          <li key={benefit.title}>
            <span className={styles.icon}>
              <ServiceIcon name={benefit.icon} />
            </span>
            <h2>{benefit.title}</h2>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Yandex360() {
  return (
    <>
      <section
        className={`${styles.container} ${styles.capabilities}`}
        id="yandex-360"
        aria-labelledby="yandex-360-title"
      >
        <p className={styles.sectionLabel}>Яндекс 360</p>
        <h2 className={styles.sectionTitle} id="yandex-360-title">
          Подключение Яндекс 360 для бизнеса
        </h2>
        <ul className={styles.capabilityGrid}>
          {yandex360Capabilities.map((capability) => (
            <li
              className={`${styles.capability} ${capability.featured ? styles.capabilityFeatured : ''}`}
              key={capability.category}
            >
              <span className={styles.icon}>
                <ServiceIcon name={capability.icon} />
              </span>
              <span className={styles.capabilityCategory}>{capability.category}</span>
              <h3>{capability.title}</h3>
              <a href="#contacts">Подключить Яндекс 360</a>
            </li>
          ))}
        </ul>
      </section>
      <section
        className={`${styles.container} ${styles.stepsSection}`}
        aria-labelledby="steps-title"
      >
        <p className={styles.sectionLabel}>Как подключить</p>
        <h2 className={styles.sectionTitle} id="steps-title">
          Подключение Яндекс 360 для бизнеса
        </h2>
        <ol className={styles.steps}>
          {connectionSteps.map((step, index) => (
            <li className={styles.step} key={step.title}>
              <span className={styles.stepNumber}>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function Pricing() {
  return (
    <section className={`${styles.container} ${styles.pricing}`} aria-labelledby="pricing-title">
      <p className={styles.sectionLabel}>Тарифы</p>
      <h2 className={styles.sectionTitle} id="pricing-title">
        Тарифы Яндекс 360 для бизнеса
      </h2>
      <div className={styles.planGrid}>
        {yandex360Plans.map((plan) => (
          <article
            className={`${styles.plan} ${plan.featured ? styles.planFeatured : ''}`}
            key={plan.title}
          >
            <header className={styles.planHeader}>
              <h3>{plan.title}</h3>
              <p className={styles.planPrice}>{plan.price}</p>
              <p className={styles.planNote}>за каждого пользователя</p>
            </header>
            <ul className={styles.planFeatures}>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a className={styles.planButton} href="#contacts">
              <span className={styles.desktopAction}>Подключить</span>
              <span className={styles.mobileAction}>Подробнее</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function YandexDirect() {
  return (
    <section
      className={`${styles.container} ${styles.direct}`}
      id="yandex-direct"
      aria-labelledby="direct-title"
    >
      <p className={styles.sectionLabel}>Яндекс Директ</p>
      <h2 className={styles.sectionTitle} id="direct-title">
        Технологии Яндекс Директа найдут ваших клиентов
      </h2>
      <ul className={styles.directGrid}>
        {directServices.map((service) => (
          <li className={styles.directCard} key={service.title}>
            <span className={styles.icon}>
              <ServiceIcon name={service.icon} />
            </span>
            <h3>{service.title}</h3>
            <a href="#contacts">Подключить Яндекс Директ</a>
          </li>
        ))}
      </ul>
      <aside className={styles.directBanner}>
        <div>
          <h3>Надёжно и оперативно</h3>
          <p>
            Автоматизируйте бизнес уже сегодня! Оставьте заявку, и мы свяжемся с вами, чтобы
            обсудить все детали!
          </p>
        </div>
        <Image src="/images/inka.svg" alt="" width={180} height={174} />
        <a className={styles.primaryButton} href="#contacts">
          Оставить заявку
        </a>
      </aside>
    </section>
  );
}

function YandexBusiness() {
  return (
    <section
      className={`${styles.container} ${styles.business}`}
      id="yandex-business"
      aria-labelledby="business-title"
    >
      <p className={styles.sectionLabel}>Яндекс Бизнес</p>
      <h2 className={styles.sectionTitle} id="business-title">
        Яндекс Бизнес для предпринимателей
      </h2>
      <p className={styles.businessLead}>
        Приведёт к вам клиентов, пока вы занимаетесь другими делами
      </p>
      <ul className={styles.businessGrid}>
        {businessServices.map((service) => (
          <li className={styles.businessCard} key={service.title}>
            <span className={styles.icon}>
              <ServiceIcon name={service.icon} />
            </span>
            <p className={styles.capabilityCategory}>{service.category}</p>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href="#contacts">Подключить Яндекс Бизнес</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ContactForm() {
  return (
    <div id="contacts">
      <LeadForm
        variant="tilda"
        compactFields
        classes={{
          section: `${styles.container} ${styles.contact}`,
          inner: styles.contactInner,
          info: styles.contactInfo,
          title: styles.contactHidden,
          lead: styles.contactHidden,
          benefits: styles.contactHidden,
          mascot: styles.contactMascot,
          panel: styles.contactPanel,
          mobileHead: styles.contactHead,
          desktopOnly: styles.contactHidden,
        }}
        title="Старт проекта"
        lead="Любим интересные, сложные проекты и собачек!"
        benefits={[]}
        mobileTitle="Старт проекта"
        mobileLead="Любим интересные, сложные проекты и собачек!"
        packageOptions={[]}
      />
    </div>
  );
}

export default function YandexPage() {
  return (
    <div className={styles.page}>
      <YandexHero />
      <About />
      <Yandex360 />
      <Pricing />
      <YandexDirect />
      <YandexBusiness />
      <ContactForm />
    </div>
  );
}
