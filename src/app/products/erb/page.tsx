import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import LeadForm from '@/components/sections/LeadForm';
import Capabilities from './Capabilities';
import { advantages, prices } from './content';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Битрикс24 Энтерпрайз — коробочная версия',
  description: 'Битрикс24 Энтерпрайз для крупной организации: возможности и стоимость лицензий.',
};

const tools = [
  'Корпоративная социальная сеть', 'Видеозвонки', 'Мессенджер', 'CRM', 'Таск-менеджер', 'Работа по скрам',
  'Диск', 'Календарь', 'База знаний', 'E-mail рассылки', 'Документы', 'Конструктор сайтов',
] as const;

function Hero() {
  return (
    <div className={styles.top} id="directions">
      <div className={styles.header}>
        <SiteHeader />
        <span className={styles.headerTitle}>Продукты</span>
        <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
          <Link className={styles.homeCrumb} href="/">Главная</Link>
          <Link href="/products">Продукты</Link>
          <span aria-current="page">Битрикс 24 Enterprise box</span>
        </nav>
      </div>
      <section className={`${styles.wide} ${styles.hero}`}>
        <div className={styles.heroMain}>
          <h1>Ищете IT-решение<br className={styles.desktopBreak} /> для крупной<br className={styles.desktopBreak} /> организации?</h1>
          <p>Всё необходимое есть в 1С-Битрикс24: Enterprise!</p>
          <a className={styles.button} href="#contacts">Получить консультацию</a>
          <div className={styles.heroVisual} aria-hidden="true" />
        </div>
        <nav className={styles.anchorNav} aria-label="Навигация по странице">
          <a href="#advantages">Преимущества</a><a href="#capabilities">Возможности</a><a href="#pricing">Стоимость</a><a href="#contacts">Получить консультацию</a><a href="#contacts">Контакты</a>
        </nav>
      </section>
    </div>
  );
}

function Tools() {
  return (
    <section className={`${styles.content} ${styles.tools}`} aria-labelledby="tools-title">
      <p className={styles.label}>Для организации работы всей компании</p>
      <h2 className={styles.sectionTitle} id="tools-title">Битрикс24 — это полный набор инструментов</h2>
      <ul>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
    </section>
  );
}

function Advantages() {
  return (
    <section className={`${styles.content} ${styles.advantages}`} id="advantages" aria-labelledby="advantages-title">
      <p className={styles.label}>Преимущества</p>
      <h2 className={styles.sectionTitle} id="advantages-title">Преимущества Битрикс24</h2>
      <ul className={styles.advantageGrid}>{advantages.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.description}</p></li>)}</ul>
      <aside className={styles.reliability}>
        <p className={styles.label}>Высокая надежность и отказоустойчивость</p>
        <strong>99,9%</strong>
        <p>Гарантированный ежемесячный показатель доступности вашего Битрикс24. Сохранение работоспособности сервиса и данных всех клиентов — ключевые приоритеты разработчика.</p>
        <a className={styles.button} href="#contacts">Оставить заявку</a>
      </aside>
    </section>
  );
}

function Pricing() {
  return (
    <section className={`${styles.content} ${styles.pricing}`} id="pricing" aria-labelledby="pricing-title">
      <p className={styles.label}>Стоимость</p>
      <h2 className={styles.sectionTitle} id="pricing-title">Стоимость тарифов</h2>
      <ul className={styles.priceGrid}>{prices.map((price) => <li key={price.note}><h3>{price.title}</h3><p>{price.note}</p><strong>{price.price}</strong></li>)}</ul>
      <p className={styles.priceNote}>Итоговая стоимость рассчитывается индивидуально. После заполнения заявки с вами свяжется менеджер для подготовки коммерческого предложения.</p>
      <a className={styles.button} href="#contacts">Узнать стоимость лицензии</a>
    </section>
  );
}

function Contact() {
  return (
    <div id="contacts">
      <LeadForm variant="tilda" compactFields classes={{
        section: `${styles.wide} ${styles.contact}`, inner: styles.contactInner, info: styles.contactInfo,
        title: styles.srOnly, lead: styles.hidden, benefits: styles.hidden, mascot: styles.contactMascot,
        panel: styles.contactPanel, mobileHead: styles.contactHead, desktopOnly: '',
      }} title="Старт проекта" lead="Любим интересные, сложные проекты и собачек!" benefits={[]}
      mobileTitle="Старт проекта" mobileLead="Любим интересные, сложные проекты и собачек!" packageOptions={[]} />
    </div>
  );
}

export default function EnterpriseBoxPage() {
  return <div className={styles.page}><Hero /><Tools /><Advantages /><Capabilities /><Pricing /><Contact /></div>;
}
