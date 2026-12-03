import type { Metadata } from 'next';
import Image from 'next/image';
import LeadForm from '@/components/sections/LeadForm';
import { aboutText, mobileServiceFeatures, providerPlans, providers } from './content';
import WhsHero from './sections/WhsHero';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Хостинг и облачные решения для 1С-Битрикс',
  description: 'Хостинг и облачная инфраструктура для 1С-Битрикс от Timeweb, Selectel и MWS.',
};

function About() {
  return (
    <section className={`${styles.container} ${styles.about}`} id="about" aria-labelledby="about-title">
      <p className={styles.sectionLabel}>О нас</p>
      <h2 className={styles.mobileSectionTitle} id="about-title">
        О нас
      </h2>
      <p className={styles.aboutCopy}>{aboutText}</p>
    </section>
  );
}

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className={styles.checkList}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Services() {
  return (
    <section
      className={`${styles.container} ${styles.services}`}
      id="services"
      aria-labelledby="services-title"
    >
      <p className={styles.sectionLabel}>Партнёры</p>
      <h2 className={styles.sectionTitle} id="services-title">
        Услуги
      </h2>
      <ul className={styles.serviceGrid}>
        {providers.map((provider) => (
          <li className={styles.serviceCard} key={provider.name}>
            <p className={styles.providerCategory}>{provider.category}</p>
            <h3>{provider.name}</h3>
            <div className={styles.desktopServiceDetails}>
              <CheckList items={provider.services} />
              <h4>Преимущества</h4>
              <CheckList items={provider.benefits} />
            </div>
            <div className={styles.mobileServiceDetails}>
              <CheckList items={mobileServiceFeatures} />
            </div>
          </li>
        ))}
      </ul>
      <aside className={styles.ctaBanner}>
        <div className={styles.bannerCopy}>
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

function Plans() {
  return (
    <section
      className={`${styles.container} ${styles.pricing}`}
      id="pricing"
      aria-labelledby="pricing-title"
    >
      <p className={styles.sectionLabel}>Стоимость</p>
      <h2 className={styles.sectionTitle} id="pricing-title">
        Цены и тарифы
      </h2>
      <div className={styles.providerGroups}>
        {providerPlans.map((provider) => (
          <section className={styles.providerGroup} key={provider.name} aria-label={provider.name}>
            <h3>{provider.name}</h3>
            <ul className={styles.planGrid}>
              {provider.plans.map((plan) => (
                <li
                  className={`${styles.planCard} ${'featured' in plan && plan.featured ? styles.planFeatured : ''}`}
                  key={plan.name}
                >
                  <h4>{plan.name}</h4>
                  <div className={styles.planPrices}>
                    {plan.prices.map((price) => (
                      <p className={styles.planPrice} key={`${price.value}-${price.period}`}>
                        <strong>{price.value}</strong>
                        {price.period && <span>{price.period}</span>}
                      </p>
                    ))}
                    {'mobilePrice' in plan && plan.mobilePrice && (
                      <p className={`${styles.planPrice} ${styles.mobileOnlyPrice}`}>
                        <strong>{plan.mobilePrice.value}</strong>
                        <span>{plan.mobilePrice.period}</span>
                      </p>
                    )}
                  </div>
                  {'featured' in plan && plan.featured && (
                    <a className={styles.buyButton} href="#contacts">
                      Купить
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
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
          title: styles.contactSrOnly,
          lead: styles.contactHidden,
          benefits: styles.contactHidden,
          mascot: styles.contactMascot,
          panel: styles.contactPanel,
          mobileHead: styles.contactHead,
          desktopOnly: '',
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

export default function WhsPage() {
  return (
    <div className={styles.page}>
      <WhsHero />
      <About />
      <Services />
      <Plans />
      <ContactForm />
    </div>
  );
}
