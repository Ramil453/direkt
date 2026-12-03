import type { Metadata } from 'next';
import Image from 'next/image';
import LeadForm from '@/components/sections/LeadForm';
import { advantages, crmPlans, crmServices, principles, sitePlans, siteServices, steps } from './content';
import SupportClients from './sections/SupportClients';
import SupportHero from './sections/SupportHero';
import ServiceIcon from './sections/ServiceIcon';
import styles from './page.module.scss';


export const metadata: Metadata = {
  title: 'Техническая поддержка',
  description: 'Техническая поддержка сайтов и проектов на платформе 1С-Битрикс и Битрикс24.',
};

function About() {
  return (
    <section className={`${styles.container} ${styles.about}`} id="about" aria-labelledby="about-title">
      <h2 id="about-title">О нас</h2>
      <p className={styles.aboutText}>
        Компания Direkt ink предлагает профессиональную техническую поддержку проектов на платформе
        Битрикс. Мы помогаем нашим клиентам решать любые технические вопросы, обеспечивая стабильную
        и эффективную работу их сайтов, порталов и приложений.
      </p>
      <ol className={styles.principles}>
        {principles.map((item, index) => (
          <li key={item.title}>
            <span className={styles.principleNumber}>{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Services() {
  return (
    <div id="services">
      <section className={`${styles.container} ${styles.services}`} aria-labelledby="sites-title">
        <p className={styles.label}>Услуги «Сайты Битрикс»</p>
        <h2 className={styles.sectionTitle} id="sites-title">Что входит в услугу «Сайты»</h2>
        <ul className={styles.serviceGrid}>
          {siteServices.map((service) => (
            <li className={styles.serviceCard} key={service.title}>
              <span className={styles.icon}><ServiceIcon name={service.icon} /></span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className={`${styles.container} ${styles.services}`} aria-labelledby="crm-title">
        <p className={styles.label}>Услуги «Битрикс24»</p>
        <h2 className={styles.sectionTitle} id="crm-title">Что входит в услугу «Битрикс24»</h2>
        <ul className={styles.serviceGrid}>
          {crmServices.map((service) => (
            <li className={styles.serviceCard} key={service.title}>
              <span className={styles.icon}><ServiceIcon name={service.icon} /></span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </li>
          ))}
        </ul>
        <aside className={styles.banner}>
          <div className={styles.bannerCopy}>
            <h3>Надёжно и оперативно</h3>
            <p>
              Обеспечьте Вашему сайту и CRM гарантированную безопасность и бесперебойную работу,
              заказав услугу технической поддержки в компании Direkt ink
            </p>
          </div>
          <div className={styles.bannerAction}>
            <Image src="/images/inka.svg" width={471} height={455} alt="" />
            <a className={styles.button} href="#contacts">Оставить заявку</a>
          </div>
        </aside>
      </section>
    </div>
  );
}

function Steps() {
  return (
    <section className={`${styles.container} ${styles.steps}`} aria-labelledby="steps-title">
      <h2 className={styles.sectionTitle} id="steps-title">Этапы работ поддержки</h2>
      <ol className={styles.stepGrid}>
        {steps.map((step, index) => (
          <li key={step.title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

type Plan = { name: string; price: string; features: readonly string[] };

function PricingGroup({
  id,
  title,
  mobileTitle,
  plans,
  briefTitle,
  briefText,
}: {
  id: string;
  title: string;
  mobileTitle?: string;
  plans: readonly Plan[];
  briefTitle: string;
  briefText: string;
}) {
  return (
    <section className={`${styles.container} ${styles.pricing}`} id={id} aria-labelledby={`${id}-title`}>
      <p className={styles.label}>Тарифы</p>
      <h2 className={styles.sectionTitle} id={`${id}-title`}>
        {mobileTitle ? (
          <>
            <span className={styles.desktopTitle}>{title}</span>
            <span className={styles.mobileTitle}>{mobileTitle}</span>
          </>
        ) : title}
      </h2>
      <ul className={styles.planGrid}>
        {plans.map((plan) => (
          <li className={`${styles.plan} ${plan.name === 'Оптима' ? styles.planFeatured : ''}`} key={plan.name}>
            <h3>Тариф «{plan.name}»</h3>
            <ul className={styles.planFeatures}>
              {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <p className={styles.planPrice}>{plan.price}</p>
            <a className={styles.planButton} href="#contacts">Оставить заявку</a>
          </li>
        ))}
      </ul>
      <aside className={styles.brief}>
        <div>
          <h3>{briefTitle}</h3>
          <p>{briefText}</p>
        </div>
        <a className={styles.button} href="#contacts">Заполнить бриф</a>
      </aside>
    </section>
  );
}

function Advantages() {
  return (
    <section className={`${styles.container} ${styles.advantages}`} aria-labelledby="advantages-title">
      <p className={styles.label}>Преимущества</p>
      <h2 className={styles.sectionTitle} id="advantages-title">Почему стоит выбрать нас?</h2>
      <ul className={styles.serviceGrid}>
        {advantages.map((item) => (
          <li className={styles.serviceCard} key={item.title}>
            <span className={styles.icon}><ServiceIcon name={item.icon} /></span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ContactForm() {
  return (
    <div className={styles.contactWrap} id="contacts">
      <LeadForm
        variant="tilda"
        compactFields
        classes={{
          section: `${styles.container} ${styles.contact}`,
          inner: styles.contactInner,
          info: styles.contactInfo,
          title: styles.srOnly,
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

export default function SupportPage() {
  return (
    <div className={styles.page}>
      <SupportHero />
      <About />
      <Services />
      <Steps />
      <PricingGroup
        id="site-pricing"
        title="Тарифы сайты 1С Битрикс"
        mobileTitle="Тарифы на поддержку 1С Битрикс"
        plans={sitePlans}
        briefTitle="Бриф WEB"
        briefText="Ваш сайт на платформе «Битрикс» нуждается в профессиональной технической поддержке? Заполните наш подробный бриф — первый шаг к бесперебойной работе вашего ресурса!"
      />
      <PricingGroup
        id="crm-pricing"
        title="Тарифы на поддержку Б24"
        plans={crmPlans}
        briefTitle="Бриф CRM"
        briefText="Ваш портал на платформе «Битрикс24» требует профессионального обслуживания? Начните с заполнения нашего брифа – это первый шаг к стабильной и эффективной работе вашей системы!"
      />
      <div className={styles.bottom}>
        <SupportClients />
        <Advantages />
        <ContactForm />
      </div>
    </div>
  );
}
