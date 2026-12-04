import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import LeadForm from '@/components/sections/LeadForm';
import { advantages, digitFeatures, digitPrices, enterpriseFeatures, enterprisePrices, uleyFeatures, uleyPrices } from './content';
import { Features, MobileDetails, ModuleDetails, Process } from './Interactive';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'HRM-порталы',
  description: 'HRM-порталы для автоматизации управления персоналом.',
};

function Hero() {
  return (
    <div className={styles.top} id="directions">
      <div className={styles.header}>
        <SiteHeader />
        <span className={styles.headerTitle}>Продукты</span>
        <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
          <Link href="/products">Продукты</Link><span aria-current="page">Автоматизация</span>
        </nav>
      </div>
      <section className={`${styles.container} ${styles.hero}`}>
        <div className={styles.heroMain}>
          <span className={styles.eyebrow}>HRM-порталы</span>
          <h1>Автоматизируйте<br className={styles.desktopBreak} /> жизненный цикл<br className={styles.desktopBreak} /> сотрудника с помощью<br className={styles.desktopBreak} /> единого информационного<br className={styles.desktopBreak} /> пространства</h1>
          <a className={styles.button} href="#contacts">Хочу демонстрацию</a>
          <div className={styles.heroVisual} aria-hidden="true" />
        </div>
        <nav className={styles.anchorNav} aria-label="Навигация по странице">
          <a href="#about">О нас</a><a href="#advantages">Преимущества</a><a href="#digit">Цифра</a><a href="#uley">Улей</a><Link href="/products/amocrm">amoCRM</Link><a href="#contacts">Контакты</a>
        </nav>
      </section>
    </div>
  );
}

function About() {
  return (
    <section className={`${styles.container} ${styles.about}`} id="about" aria-labelledby="about-title">
      <h2 className={styles.label} id="about-title">О нас</h2>
      <p>Direkt ink — являемся Золотым партнером 1С-Битрикс. Имеем многолетний опыт разработки и внедрения продуктов Битрикс24 нашими сертифицированными специалистами. Выводим бизнес на новый уровень, автоматизируя и организуя его процессы в CRM-системе.</p>
      <p>Внедряем HRM-решения для автоматизации управления персоналом. HRM-порталы упрощают найм, адаптацию, обучение, документооборот и аналитику. Интеграция с ERP и CRM-системами, интуитивный интерфейс и адаптация под бизнес-потребности делают наши решения надежным инструментом для повышения эффективности работы.</p>
    </section>
  );
}

function Advantages() {
  return (
    <section className={`${styles.container} ${styles.advantages}`} id="advantages" aria-labelledby="advantages-title">
      <p className={styles.label}>Преимущества</p>
      <h2 className={styles.sectionTitle} id="advantages-title">Преимущества</h2>
      <ul className={styles.advantageGrid}>{advantages.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.description}</p></li>)}</ul>
      <a className={`${styles.button} ${styles.advantagesMore}`} href="#digit-features">Узнать больше</a>
    </section>
  );
}

function PortalIntro({ title, description }: { title: string; description: string }) {
  return (
    <div className={styles.portalIntro}>
      <p className={styles.label}>Готовый HRM-портал</p>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <p className={styles.portalLead}>{description}</p>
      <a className={`${styles.button} ${styles.outlineButton}`} href="#contacts">Хочу демонстрацию</a>
    </div>
  );
}

function Digit() {
  return (
    <section className={`${styles.container} ${styles.digit}`} id="digit" aria-label="Цифра">
      <PortalIntro title="Цифра" description="Единое функциональное пространство для эффективного взаимодействия и коммуникации в компании." />
      <Features id="digit-features" items={digitFeatures} mobileCount={3} />
      <div className={styles.digitPricing}>
        <h3 className={styles.priceTitle}>Стоимость решения</h3>
        <ul className={styles.digitPriceGrid}>
          {digitPrices.map(([users, price]) => <li className={users === '1000' ? styles.highlight : undefined} key={users}>
            <strong>{users}</strong><span>пользователей</span><p>{price}</p><small>Стоимость за пользователя</small>
          </li>)}
        </ul>
      </div>
      <aside className={styles.banner}>
        <div><h3>Надёжно и оперативно</h3><p>Хотите вывести управление персоналом на новый уровень? Оставьте заявку, и мы поможем выбрать HRM-портал для вашего бизнеса!</p></div>
        <div className={styles.bannerAction}><Image src="/images/inka.svg" width={471} height={455} alt="" /><a className={styles.button} href="#contacts">Оставить заявку</a></div>
      </aside>
    </section>
  );
}

function Uley() {
  return (
    <section className={`${styles.container} ${styles.uley}`} id="uley" aria-label="Улей">
      <PortalIntro title="Улей" description="Автоматизируйте жизненный цикл сотрудника с помощью единого информационного пространства." />
      <Features id="uley-features" items={uleyFeatures} />
      <div className={styles.uleyPricing}>
        <h3 className={styles.subheading}>Стоимость решения</h3>
        <ModuleDetails><ul className={styles.moduleGrid}>
          {uleyPrices.map((item, index) => <li className={index === 1 ? styles.highlight : undefined} key={item.title}>
            <h4>{item.title}</h4><small>Стоимость модуля базовая / на 1000 пользователей</small><strong>{item.price}</strong>
            {'description' in item && <p>{item.description}</p>}
            {'details' in item && <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
          </li>)}
        </ul></ModuleDetails>
      </div>
    </section>
  );
}

function Enterprise() {
  return (
    <section className={`${styles.container} ${styles.enterprise}`} id="enterprise" aria-label="Битрикс24 Enterprise">
      <PortalIntro title="Битрикс24 Enterprise" description="Универсальная HR Tech-платформа года." />
      <Features id="enterprise-features" items={enterpriseFeatures} />
      <MobileDetails id="enterprise-pricing">
        <h3 className={styles.subheading}>Стоимость решения</h3>
        <ul className={`${styles.moduleGrid} ${styles.enterpriseGrid}`}>
          {enterprisePrices.map((item) => <li key={item.note}><h4>{item.title}</h4><small>{item.note}</small><strong>{item.price}</strong></li>)}
        </ul>
      </MobileDetails>
    </section>
  );
}

function Contact() {
  return (
    <div id="contacts">
      <LeadForm variant="tilda" compactFields classes={{
        section: `${styles.container} ${styles.contact}`, inner: styles.contactInner, info: styles.contactInfo,
        title: styles.srOnly, lead: styles.hidden, benefits: styles.hidden, mascot: styles.contactMascot,
        panel: styles.contactPanel, mobileHead: styles.contactHead, desktopOnly: '',
      }} title="Старт проекта" lead="Любим интересные, сложные проекты и собачек!" benefits={[]}
      mobileTitle="Старт проекта" mobileLead="Любим интересные, сложные проекты и собачек!" packageOptions={[]} />
    </div>
  );
}

export default function HrmPage() {
  return <div className={styles.page}><Hero /><About /><Advantages /><Digit /><Uley /><Enterprise /><Process /><Contact /></div>;
}
