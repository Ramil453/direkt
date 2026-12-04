import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import LeadForm from '@/components/sections/LeadForm';
import { partners } from './content';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Интеграция и внедрение контакт-центров',
  description: 'Интеграция контакт-центров и коммуникационных сервисов с Битрикс24.',
};

const advantages = ['Стабильную работу', 'Поддержку вашего бизнеса', 'Полный цикл услуг'] as const;

function Hero() {
  return (
    <div className={styles.top} id="directions">
      <div className={styles.header}>
        <SiteHeader />
        <span className={styles.headerTitle}>Продукты</span>
        <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
          <Link href="/products">Продукты</Link>
          <Link href="/products/bitrix24">Битрикс 24</Link>
          <span aria-current="page">Контакт-центры</span>
        </nav>
      </div>
      <section className={`${styles.wide} ${styles.hero}`}>
        <div className={styles.heroMain}>
          <h1>Интеграция и внедрение контакт-центров</h1>
          <p>Компания Direkt Ink предлагает вам уникальное решение — интеграцию и внедрение контакт-центров на платформе Битрикс24.</p>
          <a className={styles.button} href="#contacts">Запросить консультацию</a>
          <div className={styles.heroVisual} aria-hidden="true" />
        </div>
        <nav className={styles.anchorNav} aria-label="Навигация по странице">
          <a href="#about">О нас</a><a href="#mtt">Телефония</a><a href="#chatapp">Мессенджеры</a><a href="#sigma">SMS рассылки</a><a href="#mailganer">Email</a><a href="#justai">AI ассистенты</a><a href="#contacts">Контакты</a>
        </nav>
      </section>
    </div>
  );
}

function About() {
  return (
    <section className={`${styles.wide} ${styles.about}`} id="about" aria-labelledby="about-title">
      <h2 id="about-title">О нас</h2>
      <p>В мире, где каждый клиент важен, эффективное взаимодействие с ними становится ключом к успеху. Компания Direkt Ink предлагает вам уникальное решение — интеграцию и внедрение контакт-центрами на платформе Битрикс24. Мы поможем вам создать мощный инструмент для управления коммуникациями, который обеспечит:<span className={styles.mobileAdvantages}> стабильную работу, поддержку вашего бизнеса, полный цикл услуг</span></p>
      <ul className={styles.advantages}>{advantages.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>
  );
}

function PartnerNavigation() {
  return (
    <section className={`${styles.wide} ${styles.partnerNavigation}`} aria-labelledby="partners-title">
      <p className={styles.label}>Партнёры</p>
      <h2 className={styles.sectionTitle} id="partners-title">Контакт-центры</h2>
      <ul>{partners.map((partner) => <li key={partner.id}><a href={`#${partner.id}`} aria-label={`Перейти к ${partner.name}`}><Image src={partner.logo} alt={partner.name} width={partner.logoWidth} height={partner.logoHeight} /></a></li>)}</ul>
    </section>
  );
}

function PartnerSection({ partner, reverse = false }: { partner: (typeof partners)[number]; reverse?: boolean }) {
  return (
    <section className={`${styles.wide} ${styles.partner}`} id={partner.id} aria-labelledby={`${partner.id}-title`}>
      <div className={`${styles.partnerIntro} ${reverse ? styles.reverse : ''}`}>
        <div className={styles.partnerCopy}>
          <p className={styles.label}>{partner.category}</p>
          <h2 className={styles.sectionTitle} id={`${partner.id}-title`}>{partner.name}</h2>
          <p className={styles.description}>{partner.description}</p>
          <a className={styles.outlineButton} href="#contacts"><span className={styles.desktopAction}>Заказать интеграцию с {partner.name}</span><span className={styles.mobileAction}>Интеграция с {partner.name}</span></a>
        </div>
        <div className={styles.partnerVisual}><Image src={partner.logo} alt="" width={partner.logoWidth} height={partner.logoHeight} /></div>
      </div>
      <div className={styles.products}>
        <h3>Продукты {partner.name}</h3>
        <ul className={`${styles.productGrid} ${partner.products.length === 4 ? styles.fourProducts : ''}`}>
          {partner.products.map((product, index) => (
            <li key={`${product.title}-${index}`}>
              <h4>{product.title}</h4><p>{product.description}</p>
            </li>
          ))}
          {partner.id === 'chatapp' && <li className={styles.mobileDuplicate} aria-hidden="true"><h4>{partner.products[0].title}</h4><p>{partner.products[0].description}</p></li>}
        </ul>
      </div>
    </section>
  );
}

function Promotion() {
  return (
    <aside className={`${styles.wide} ${styles.promotion}`}>
      <div className={styles.promotionCopy}><h2>Надёжно и оперативно</h2><p>Готовы вывести ваш контакт-центр на новый уровень? Оставьте заявку, и мы свяжемся с вами, чтобы обсудить все детали!</p></div>
      <div className={styles.promotionAction}><Image src="/images/inka.svg" alt="" width={471} height={455} /><a className={styles.button} href="#contacts">Оставить заявку</a></div>
    </aside>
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

export default function ContactCentersPage() {
  return (
    <div className={styles.page}>
      <Hero /><About /><PartnerNavigation />
      {partners.map((partner) => (
        <div key={partner.id}>
          <PartnerSection partner={partner} reverse={partner.id === 'chatapp' || partner.id === 'mailganer'} />
          {partner.id === 'chatapp' && <Promotion />}
        </div>
      ))}
      <Contact />
    </div>
  );
}
