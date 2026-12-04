import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import LeadForm from '@/components/sections/LeadForm';
import Capabilities from './Capabilities';
import { pricing, products } from './content';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Корпоративная база знаний в Битрикс24',
  description: 'Корпоративная база знаний и решения для работы с знаниями компании в Битрикс24.',
};

function Hero() {
  return (
    <div className={styles.top} id="directions">
      <div className={styles.header}>
        <SiteHeader />
        <span className={styles.headerTitle}>Продукты</span>
        <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
          <Link href="/products">Продукты</Link><span aria-current="page">Корпоративная база знаний</span>
        </nav>
      </div>
      <section className={`${styles.container} ${styles.hero}`}>
        <div className={styles.heroMain}>
          <div>
            <h1>Корпоративная база<br className={styles.desktopBreak} /> знаний в Битрикс24</h1>
            <p>Мгновенный доступ к знаниям вашей компании с Bitrix24: объедините команду и ресурсы.</p>
            <a className={styles.button} href="#about">Узнать больше</a>
          </div>
          <div className={styles.heroVisual} aria-hidden="true" />
        </div>
        <nav className={styles.anchorNav} aria-label="Навигация по странице">
          <a href="#about">О нас</a><a href="#capabilities">Функциональные возможности</a><a href="#products">Продукты</a><a href="#pricing">Стоимость</a><a href="#contacts">Контакты</a>
        </nav>
      </section>
    </div>
  );
}

function About() {
  return (
    <section className={`${styles.container} ${styles.about}`} id="about" aria-labelledby="about-title">
      <h2 className={styles.label} id="about-title">О нас</h2>
      <p>Выводим бизнес на новый уровень, автоматизируя и организуя его процессы в CRM-системе. Одно из направлений деятельности нашей компании — внедрение и настройка программного продукта «Битрикс24» индивидуально под требования и бизнес заказчика. Являемся Золотым партнером 1С-Битрикс. Имеем многолетний опыт разработки и внедрения продуктов Битрикс24 нашими сертифицированными специалистами.</p>
    </section>
  );
}

function Products() {
  return (
    <section className={`${styles.container} ${styles.products}`} id="products" aria-labelledby="products-title">
      <p className={styles.label}>Решения</p>
      <h2 className={styles.sectionTitle} id="products-title">Продукты</h2>
      <div className={styles.productGrid}>
        {products.map((product) => (
          <article className={styles.product} key={product.title}>
            <h3>{product.title}</h3><p>{product.description}</p>
            <h4><span className={styles.desktopFeatureTitle}>Уникальные функции</span><span className={styles.mobileFeatureTitle}>Функционал</span></h4>
            <ul>{product.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </article>
        ))}
      </div>
      <aside className={styles.banner}>
        <div><h3>Надёжно и оперативно</h3><p>Автоматизируйте бизнес уже сегодня!<br />Оставьте заявку, и мы свяжемся с вами, чтобы обсудить все детали!</p></div>
        <div className={styles.bannerAction}><Image src="/images/inka.svg" width={471} height={455} alt="" /><a className={styles.button} href="#contacts">Оставить заявку</a></div>
      </aside>
    </section>
  );
}

function Pricing() {
  return (
    <section className={`${styles.container} ${styles.pricing}`} id="pricing" aria-labelledby="pricing-title">
      <p className={styles.label}>Стоимость</p>
      <h2 className={styles.sectionTitle} id="pricing-title">Цены и тарифы <span className={styles.desktopPriceTitle}>за пользователей</span></h2>
      <p className={styles.priceDisclaimer}>Цены приведены по макету; актуальность уточняйте у специалистов.</p>
      {pricing.map((product) => (
        <article className={styles.priceGroup} key={product.title}>
          <h3>{product.title}</h3>
          {product.period && <p className={styles.period}>За год</p>}
          <div className={styles.priceGrid}>
            {product.plans.map(([name, price], index) => (
              <div className={`${styles.priceCard} ${index === 1 ? styles.featured : ''}`} key={name}>
                <h4>{name === 'Профессиональный тариф' ? <><span className={styles.desktopPriceTitle}>{name}</span><span className={styles.mobilePriceTitle}>Продвинутый тариф</span></> : name}</h4><p>{price}</p>
              </div>
            ))}
          </div>
          <a className={styles.button} href="#contacts">Заказать решение</a>
        </article>
      ))}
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

export default function KnowledgeBasePage() {
  return <div className={styles.page}><Hero /><About /><Capabilities /><Products /><Pricing /><Contact /></div>;
}
