import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import LeadForm from '@/components/sections/LeadForm';
import { benefits, employeeDocuments, employerDocuments, steps, workspaceFeatures } from './content';
import BenefitIcon from './sections/BenefitIcon';
import Promotion from './sections/Promotion';
import aboutImage from './assets/about.png';
import capabilityImage from './assets/capability.png';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Битрикс24 КЭДО + Госключ',
  description: 'Подписание кадровых документов в Битрикс24 КЭДО с Госключом.',
};

function Hero() {
  return (
    <div className={styles.top} id="directions">
      <div className={styles.header}>
        <SiteHeader />
        <span className={styles.headerTitle}>Продукты</span>
        <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
          <Link href="/products">Продукты</Link>
          <span aria-current="page">Битрикс КЭДО + Госключ</span>
        </nav>
      </div>
      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="hero-title">
        <div className={styles.heroMain}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>Теперь в Битрикс24</span>
            <h1 id="hero-title">Подписывайте кадровые документы с Битрикс24 КЭДО + Госключ</h1>
            <ul className={styles.heroBenefits}>
              <li>Доступ к КЭДО без доплат</li>
              <li>Бесплатная отправка документов</li>
              <li>Без расходов на электронные ключи для сотрудников</li>
            </ul>
            <a className={styles.button} href="#contacts">Оставить заявку</a>
          </div>
          <div className={styles.heroVisual} aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="currentColor">
              <path d="M13 5h24l12 12v9l-5 5V20H34V9H13v46h27v-6l5-5v11c0 3-2 5-5 5H13c-3 0-5-2-5-5V10c0-3 2-5 5-5Z" />
              <path d="M39 42 54 27l5 5-15 15-7 2 2-7ZM56 25l2-2c1-1 3-1 4 0l1 1c1 1 1 3 0 4l-2 2-5-5ZM15 48c4-1 4-9 7-9s1 6 4 6 2-4 5-4 1 6 5 5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        </div>
        <nav className={styles.anchorNav} aria-label="Навигация по странице">
          <a href="#how">Как это работает</a>
          <a href="#promotion">Акция</a>
          <a href="#capabilities">Возможности</a>
        </nav>
      </section>
    </div>
  );
}

function About() {
  return (
    <section className={`${styles.container} ${styles.about}`} aria-labelledby="about-title">
      <div>
        <h2 className={styles.label} id="about-title">О сервисе</h2>
        <p>Для подписания кадровых документов больше не нужно идти в офис, отправлять курьера
          или оплачивать электронные ключи. Теперь поставить подпись можно онлайн в Битрикс24.
          И там же работать с задачами и чатиться — всё внутри одного сервиса.</p>
      </div>
      <Image src={aboutImage} alt="Работа с документами в Битрикс24" className={styles.aboutImage} sizes="(max-width: 760px) 1px, 42vw" />
    </section>
  );
}

function Benefits() {
  return (
    <section className={`${styles.container} ${styles.benefits}`} aria-labelledby="benefits-title">
      <p className={styles.label}>Преимущества</p>
      <h2 className={styles.sectionTitle} id="benefits-title">Выгодно и удобно для компании</h2>
      <ul className={styles.benefitGrid}>
        {benefits.map((benefit) => (
          <li className={styles.benefitCard} key={benefit.title}>
            <span className={styles.icon}><BenefitIcon name={benefit.icon} /></span>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}{benefit.icon === 'scales' && <> <a className={styles.law} href="https://www.consultant.ru/document/cons_doc_LAW_112701/">ФЗ от 06.04.2011 № 63-ФЗ</a>.</>}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className={`${styles.container} ${styles.how}`} id="how" aria-labelledby="how-title">
      <p className={styles.label}>Как это работает</p>
      <h2 className={styles.sectionTitle} id="how-title">Как работает Битрикс24 КЭДО + Госключ</h2>
      <p className={styles.howLead}>Госключ — это мобильное приложение от Минцифры РФ, в котором можно бесплатно получить сертификат усиленной электронной подписи.</p>
      <ol className={styles.stepGrid}>
        {steps.map((step, index) => (
          <li key={step.title}>
            <span className={styles.stepNumber}>{String(index + 1).padStart(2, '0')}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function WorkspaceIcon({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      {index === 0 && <><circle cx="12" cy="8" r="3" /><circle cx="4" cy="9" r="2" /><circle cx="20" cy="9" r="2" /><path d="M6 20v-2a6 6 0 0 1 12 0v2H6ZM1 19v-2a4 4 0 0 1 4-4m18 6v-2a4 4 0 0 0-4-4" /></>}
      {index === 1 && <><path d="m2 6 2 2 3-4M9 6h13M2 13l2 2 3-4M9 13h13M2 20l2 2 3-4M9 20h13" /></>}
      {index === 2 && <><rect x="4" y="7" width="16" height="13" rx="3" /><path d="M12 3v4M2 11v5m20-5v5M8 16h8" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /></>}
      {index === 3 && <><rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="8" cy="10" r="2" /><path d="M5 16c0-2 1-3 3-3s3 1 3 3m3-5h5m-5 4h5" /></>}
      {index === 4 && <><path d="M2 4h3l2 11h12l3-8H6" /><circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></>}
      {index === 5 && <><circle cx="12" cy="12" r="3" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2" /></>}
    </svg>
  );
}

function Workspace() {
  return (
    <section className={`${styles.container} ${styles.workspace}`} aria-labelledby="workspace-title">
      <p className={styles.label}>Всё в одном месте</p>
      <h2 className={styles.sectionTitle} id="workspace-title">Подписание там же, где и вся работа — в Битрикс24</h2>
      <p>Не нужно регистрировать всех в отдельном сервисе для документов.<br />Битрикс24 — это полноценное рабочее место, где есть все необходимое.</p>
      <ul>{workspaceFeatures.map((feature, index) => <li key={feature}><WorkspaceIcon index={index} />{feature}</li>)}</ul>
    </section>
  );
}

function Savings() {
  return (
    <section className={`${styles.container} ${styles.savings}`} aria-labelledby="savings-title">
      <p className={styles.label}>Стоимость</p>
      <h2 className={styles.sectionTitle} id="savings-title">КЭДО без доплат. А это огромная экономия бюджета</h2>
      <p className={styles.savingsLead}>Битрикс24 КЭДО бесплатно доступен на тарифах Профессиональный и Энтерпрайз. Не нужно оплачивать электронную подпись за каждого сотрудника, платить за доступ к КЭДО или за каждый отправленный документ, в отличие от большинства сервисов. Это значительно сокращает расходы компании.</p>
      <a className={styles.button} href="#contacts">Оставить заявку</a>
      <div className={styles.comparison}>
        <article>
          <span aria-hidden="true">✓</span>
          <h3>С Битрикс24 КЭДО + Госключ</h3>
          <p>В Битрикс24 нет постоянных дополнительных трат. Так, компания из 400 сотрудников будет экономить от 320 000 ₽ в год на КЭДО. Сэкономленные средства компании можно направить на развитие и масштабирование бизнеса.</p>
        </article>
        <article>
          <span aria-hidden="true">×</span>
          <h3>С другими провайдерами подписи</h3>
          <p>За каждого нового сотрудника нужно платить за электронную подпись. Это намного увеличивает расходы компании.</p>
        </article>
      </div>
    </section>
  );
}

function Documents() {
  return (
    <section className={`${styles.container} ${styles.documents}`} aria-labelledby="documents-title">
      <p className={styles.label}>Документы</p>
      <h2 className={styles.sectionTitle} id="documents-title">Подписывайте кадровые документы через Битрикс24 КЭДО + Госключ</h2>
      <div className={styles.documentGrid}>
        {[
          { title: 'Работодатель', badge: 'УКЭП', items: employerDocuments, note: 'п. 1 ст. 22.3 ТК РФ' },
          { title: 'Работник', badge: 'УНЭП', items: employeeDocuments, note: 'п. 4 ст. 22.3 ТК' },
        ].map((group) => (
          <article key={group.title}>
            <span>{group.badge}</span>
            <h3>{group.title}</h3>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            <p>{group.note}</p>
          </article>
        ))}
      </div>
      <p className={styles.documentNote}>4 документа, которые по закону нужно подписывать только на бумаге: приказ об увольнении, инструктаж по охране труда, акт о несчастном случае, трудовая книжка (если нет перехода на электронную книжку).</p>
    </section>
  );
}

function Capabilities() {
  return (
    <section className={`${styles.container} ${styles.capabilities}`} id="capabilities" aria-labelledby="capabilities-title">
      <p className={styles.label}>Возможности</p>
      <h2 className={styles.sectionTitle} id="capabilities-title">КЭДО в Битрикс24 — удобно для каждого в компании</h2>
      <article className={styles.capabilityCard}>
        <div>
          <span className={styles.icon}><BenefitIcon name="people" /></span>
          <h3>Подходит для всех сотрудников</h3>
          <p>С офисными, удаленными и работающими «в полях» без компьютера сотрудниками можно подписать документы онлайн. Не нужно ехать в офис, отправлять документы по почте или курьером.</p>
        </div>
        <Image src={capabilityImage} alt="Подготовка документа на подпись в Битрикс24" sizes="(max-width: 760px) 1px, 30vw" />
      </article>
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

export default function KedoPage() {
  return (
    <div className={styles.page}>
      <Hero />
      <About />
      <Benefits />
      <HowItWorks />
      <Workspace />
      <Savings />
      <Documents />
      <Capabilities />
      <Promotion />
      <Contact />
    </div>
  );
}
