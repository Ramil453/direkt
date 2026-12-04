import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import LeadForm from '@/components/sections/LeadForm';
import Technologies from './Technologies';
import { benefits, cloudBenefits, plans } from './content';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Битрикс24 Энтерпрайз — облачная версия',
  description: 'Облачный тариф Битрикс24 Энтерпрайз: технологии, преимущества и стоимость.',
};

function Hero() {
  return (
    <div className={styles.top} id="directions">
      <div className={styles.header}>
        <SiteHeader />
        <span className={styles.headerTitle}>Продукты</span>
        <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
          <Link href="/products">Продукты</Link>
          <span aria-current="page">Битрикс 24 Enterprise cloud</span>
        </nav>
      </div>
      <section className={`${styles.wide} ${styles.hero}`}>
        <div className={styles.heroMain}>
          <h1>Новый облачный<br className={styles.desktopBreak} /> тариф Энтерпрайз</h1>
          <p>Новый тариф Энтерпрайз создан специально для средних и крупных компаний — на 250-500-1000 и более сотрудников.</p>
          <a className={styles.button} href="#pricing">Купить</a>
          <div className={styles.heroVisual} aria-hidden="true" />
        </div>
        <nav className={styles.anchorNav} aria-label="Навигация по странице">
          <a href="#technologies">Возможности</a><a href="#pricing">Стоимость</a><a href="#cloud">Почему облако</a><a href="#contacts">Получить консультацию</a><a href="#contacts">Контакты</a>
        </nav>
      </section>
    </div>
  );
}

function Benefits() {
  return (
    <section className={`${styles.content} ${styles.benefits}`} aria-label="Преимущества тарифа">
      <ul>{benefits.map((item) => <li key={item.title}><h2>{item.title}</h2><p>{item.description}</p></li>)}</ul>
    </section>
  );
}

function CloudPricing() {
  return (
    <section className={`${styles.content} ${styles.pricing}`} id="pricing" aria-labelledby="pricing-title">
      <p className={styles.label}>Стоимость</p>
      <h2 className={styles.sectionTitle} id="pricing-title">Тариф Энтерпрайз подстраивается под масштаб вашего бизнеса</h2>
      <ul className={styles.priceGrid}>{plans.map((plan, index) => (
        <li className={index === 1 ? styles.featured : ''} key={plan.users}>
          <h3>{plan.name}</h3><p className={styles.period}>при покупке на год</p>
          <p className={styles.planCapacity}><span>{plan.users}</span><span>{plan.storage}</span></p>
          <div className={styles.prices}><s>{plan.oldPrice} ₽/мес</s><strong>{plan.price} ₽/мес <span>−20%</span></strong><p>за всех пользователей</p></div>
          <a className={styles.priceButton} href="#contacts">Оставить заявку</a>
        </li>
      ))}</ul>
      <p className={styles.priceDisclaimer}>Цены и условия приведены по макету; актуальность уточняйте у специалистов.</p>
      <p className={styles.largeCompany}>Больше 1000 сотрудников? Вы можете <a href="#contacts">купить тариф Энтерпрайз</a><br /> для крупных компаний — от 1000 сотрудников и более.</p>
    </section>
  );
}

function CloudAdvantages() {
  return (
    <section className={`${styles.content} ${styles.cloud}`} id="cloud" aria-labelledby="cloud-title">
      <p className={styles.label}>Почему облако</p>
      <h2 className={styles.sectionTitle} id="cloud-title">Почему облачный сервис выгоднее коробки</h2>
      <ul>{cloudBenefits.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.description}</p></li>)}</ul>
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

export default function EnterpriseCloudPage() {
  return <div className={styles.page}><Hero /><Benefits /><CloudPricing /><Technologies /><CloudAdvantages /><Contact /></div>;
}
