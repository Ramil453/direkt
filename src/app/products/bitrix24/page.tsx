import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import LeadForm from '@/components/sections/LeadForm';
import { advantages, boxPlans, desktopCapabilities, marketplacePlans, specializations, stages, strengths, type MarketplacePlan } from './content';
import { Capabilities, CloudPricing, Stages } from './Interactive';
import screen from './assets/screen.jpg';
import work from './assets/work.jpg';
import crm from './assets/crm.jpg';
import tasks from './assets/tasks.jpg';
import sites from './assets/sites.jpg';
import automation from './assets/automation.jpg';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Битрикс24',
  description: 'Внедрение Битрикс24 для организации работы компании и управления продажами.',
};

function Hero() {
  return (
    <div className={styles.top} id="directions">
      <div className={styles.headerBand}>
        <div className={styles.header}>
          <SiteHeader />
          <span className={styles.headerTitle}>Продукты</span>
          <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
            <Link href="/products">Продукты</Link>
            <span aria-current="page">Платформа Битрикс 24</span>
          </nav>
        </div>
      </div>
      <section className={`${styles.container} ${styles.hero}`}>
        <h1>Битрикс24 помогает бизнесу работать</h1>
        <p>Единый сервис со всем необходимым для организации работы<br className={styles.mobileBreak} /> компании, ведения продаж, работы с клиентами и маркетинга.</p>
        <a className={styles.button} href="#contacts">Заказать внедрение</a>
      </section>
      <ul className={`${styles.container} ${styles.strengths}`}>
        {strengths.map((item) => (
          <li key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

const capabilityImages = { work, crm, tasks, sites, automation };

function DesktopCapabilities() {
  return (
    <div className={`${styles.container} ${styles.desktopCapabilities}`}>
      <section aria-labelledby="desktop-capabilities-title">
        <h2 className={styles.sectionTitle} id="desktop-capabilities-title">Что такое Битрикс24?</h2>
        <p className={styles.desktopIntro}>Вам не нужно искать десятки сервисов для различных процессов и интегрировать их друг с другом — всё, что вы ищете, уже есть в Битрикс24, готовое для работы на старте, по низкой цене.</p>
        <nav className={styles.capabilityNav} aria-label="Возможности Битрикс24">
          {[desktopCapabilities[0], desktopCapabilities[2], desktopCapabilities[1], desktopCapabilities[3], desktopCapabilities[4]].map((item) => (
            <a href={`#feature-${item.id}`} key={item.id}>{item.title}</a>
          ))}
        </nav>
        <Image className={styles.screenImage} src={screen} alt="Рабочее пространство Битрикс24" sizes="(max-width: 760px) 1px, 94vw" />
      </section>
      {desktopCapabilities.map((item, index) => (
        <section className={`${styles.featureRow} ${index % 2 ? styles.featureReverse : ''}`} id={`feature-${item.id}`} key={item.id} aria-labelledby={`feature-${item.id}-title`}>
          <div className={styles.featureCopy}>
            <h2 className={styles.sectionTitle} id={`feature-${item.id}-title`}>{item.title}</h2>
            <p className={styles.featureLead}>{item.lead}</p>
            {item.details.map((detail) => (
              <div className={styles.featureDetail} key={detail.title}>
                <h3>{detail.title}</h3>
                <p>{detail.text}</p>
              </div>
            ))}
            <a className={styles.button} href="#contacts">Заказать внедрение</a>
          </div>
          <Image className={styles.featureImage} src={capabilityImages[item.image]} alt="" sizes="(max-width: 760px) 1px, 45vw" />
        </section>
      ))}
    </div>
  );
}

function Marketplace({ id, title, plans, box = false }: { id: string; title: string; plans: readonly MarketplacePlan[]; box?: boolean }) {
  return (
    <section className={`${styles.container} ${styles.marketplace}`} id={id} aria-labelledby={`${id}-title`}>
      <h2 className={styles.sectionTitle} id={`${id}-title`}>{title}</h2>
      <p className={styles.marketNote}>Цена указана без НДС</p>
      <div className={styles.marketGrid}>
        {plans.map((plan) => (
          <article className={`${styles.plan} ${styles.marketPlan}`} key={plan.name}>
            {box && <p className={styles.license}>Для лицензии</p>}
            <h3>{plan.name}</h3>
            <p className={styles.users}>{plan.users}</p>
            <p className={styles.oldPrice}><s>{plan.oldPrice} ₽/мес.</s></p>
            <p className={styles.price}>{plan.price} ₽{!box && '/мес.'}<span className={`${styles.discount} ${styles.marketDiscount}`}>-50%</span></p>
            {!box && <p className={styles.priceNote}>за всех пользователей</p>}
            <a className={styles.button} href="#contacts">Купить</a>
          </article>
        ))}
      </div>
      <a className={styles.conditions} href="#contacts">УСЛОВИЯ АКЦИИ</a>
    </section>
  );
}

function Boosts() {
  return (
    <section className={`${styles.container} ${styles.boosts}`} aria-labelledby="boosts-title">
      <h2 className={styles.sectionTitle} id="boosts-title">Что такое Бусты Битрикс24</h2>
      <p className={styles.boostLead}>Бусты — это дополнительные возможности Битрикс24, которые можно получить без смены тарифного плана.</p>
      <p className={styles.boostSubhead}>Работайте комфортно, не думая о лимитах.</p>
      <div className={styles.boostGrid}>
        <article className={styles.boost}>
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <circle cx="19" cy="12" r="7" /><path d="M6 39v-5c0-6 5-10 13-10s13 4 13 10v5m1-24 4 4 7-8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h3>Буст скорости</h3>
          <p>документы в CRM генерируются быстрее</p>
        </article>
        <article className={styles.boost}>
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <path d="m24 4 6 12 13 2-9.5 9 2.5 13-12-6-12 6 2.5-13L5 18l13-2 6-12Z" strokeLinejoin="round" />
          </svg>
          <h3>Буст CoPilot</h3>
          <div>
            <strong>1000 запросов или...</strong>
            <p>100 мозговых штурмов в CoPilot<br />300 креативов для рекламы<br />200 статей для блога<br />300+ расшифровок звонков в CRM</p>
          </div>
        </article>
      </div>
      <a className={styles.button} href="#contacts">КУПИТЬ БУСТЫ</a>
    </section>
  );
}

function Advantages() {
  return (
    <section className={`${styles.container} ${styles.advantages}`} aria-labelledby="advantages-title">
      <h2 className={styles.sectionTitle} id="advantages-title">Наши преимущества</h2>
      <p className={styles.advantagesLead}>Мы можем выполнить практически любые задачи и всегда в срок. А также мы проводим аудит и консультации для бизнеса</p>
      <ol>
        {advantages.map((item, index) => (
          <li key={item.title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div><h3>{item.title}</h3><p>{item.description}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Specializations() {
  return (
    <section className={`${styles.container} ${styles.specializations}`} aria-labelledby="specializations-title">
      <h2 className={styles.sectionTitle} id="specializations-title">Наша специализация</h2>
      <p>Мы можем выполнить практически любые задачи и всегда в срок. А также мы проводим аудит и консультации для бизнеса</p>
      <ul>
        {specializations.map((item, index) => (
          <li key={item.title}>
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {index === 0 && <path d="M3 8V5h9l3 3h14v18H3z" strokeLinejoin="round" />}
              {index === 1 && <><rect x="3" y="5" width="26" height="18" rx="2" /><path d="M16 23v4m-6 0h12" /></>}
              {index === 2 && <path d="m6 22 15-15 4 4L10 26H6v-4ZM19 9l4 4M5 28h23" strokeLinejoin="round" />}
              {index === 3 && <><rect x="6" y="3" width="20" height="26" rx="2" /><circle cx="16" cy="13" r="4" /><path d="M16 17v8" /></>}
              {index === 4 && <><path d="M4 5h11l13 13-10 10L4 14V5Z" strokeLinejoin="round" /><circle cx="10" cy="11" r="1" /></>}
              {index === 5 && <><path d="M5 28V8l12-5v25M17 11h10v17M2 28h28" /><path d="M9 10h3m-3 5h3m-3 5h3m8-5h3m-3 5h3" /></>}
            </svg>
            <h3>{item.title}</h3><p>{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function DesktopStages() {
  return (
    <section className={`${styles.container} ${styles.desktopStages}`} aria-labelledby="desktop-stages-title">
      <h2 className={styles.sectionTitle} id="desktop-stages-title">Этапы внедрения Битрикс24</h2>
      <ol>
        {stages.map((stage, index) => (
          <li key={stage.title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div><h3>{stage.title}</h3><p>{stage.description}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact() {
  return (
    <div id="contacts">
      <LeadForm
        variant="tilda"
        compactFields
        classes={{
          section: `${styles.container} ${styles.contact}`,
          inner: styles.contactInner,
          info: styles.contactInfo,
          title: styles.srOnly,
          lead: styles.hidden,
          benefits: styles.hidden,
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

export default function Bitrix24Page() {
  return (
    <div className={styles.page}>
      <Hero />
      <Capabilities />
      <DesktopCapabilities />
      <CloudPricing />
      <Marketplace id="marketplace" title="Битрикс24 Маркетплейс" plans={marketplacePlans} />
      <Marketplace id="marketplace-box" title="Битрикс24 Маркетплейс для коробочных редакций продается на 12 месяцев." plans={boxPlans} box />
      <Boosts />
      <section className={`${styles.container} ${styles.trial}`} aria-labelledby="trial-title">
        <h2 id="trial-title">Бесплатный тариф</h2>
        <p>Прямо сейчас вы можете испытать бесплатный Битрикс24 без ограничений по пользователям</p>
        <a className={styles.button} href="#contacts">ХОЧУ ПОПРОБОВАТЬ</a>
        <div className={styles.trialCard} aria-hidden="true" />
      </section>
      <Specializations />
      <Advantages />
      <Stages />
      <DesktopStages />
      <Contact />
    </div>
  );
}
