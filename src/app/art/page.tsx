import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import LeadForm from '@/components/sections/LeadForm';
import { Levels, WorkProcess } from './InteractiveSections';
import { anatomy, scenarios } from './content';
import hero from './assets/hero.png';
import shared from '../web/page.module.scss';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Art — дизайн и айдентика',
  description: 'Айдентика, бренд-платформы и дизайн-системы для бизнеса.',
};

export default function ArtPage() {
  return <div className={styles.page}>
    <div className={styles.top} id="directions">
      <div className={styles.header}><SiteHeader /></div>
      <nav className={styles.navigation} aria-label="Направления">
        <p>Направления</p>
        <div><Link href="/web">Web</Link><Link href="/art" aria-current="page">Art</Link><Link href="/system">System</Link></div>
      </nav>
    </div>
    <section className={`${styles.container} ${styles.hero}`}>
      <div>
        <h1>Система<br />которой<br /><span>говорит</span><br />ваш бренд</h1>
        <p>Создаём айдентику, бренд-платформы и дизайн-системы для компаний, продуктов и digital-проектов. Помогаем бренду выглядеть цельно — от логотипа до сайта, интерфейса и презентаций</p>
        <div className={styles.tags}>{['Айдентика', 'Презентации', 'Гайдбук', 'Брендбук', 'UI-kit', 'Digital-графика'].map((tag) => <span key={tag}>{tag}</span>)}</div>
      </div>
      <Image className={styles.heroImage} src={hero} alt="" priority />
    </section>
    <Levels />
    <section className={`${styles.container} ${styles.scenarios}`}>
      <p className={styles.eyebrow}>СЦЕНАРИИ</p>
      <h2>Три ситуации, в которых<br className={styles.desktopBreak} /> ART решает больше, чем дизайн</h2>
      <p className={styles.lead}>Чаще всего к нам приходят с одной из трех задач и в каждой система меняет не картинку, а то, как бренд влияет на бизнес</p>
      <div className={styles.scenarioGrid}>{scenarios.map((scenario) => <article key={scenario.title}>
        <Image src={scenario.image} alt="" /><h3>{scenario.title}</h3><p>{scenario.description}</p>
      </article>)}</div>
      <a className={styles.brief} href="#contacts">Заполнить бриф</a>
    </section>
    <section className={`${styles.container} ${styles.anatomy}`}>
      <p className={styles.eyebrow}>АНАТОМИЯ БРЕНДА</p>
      <h2>Бренд это не логотип, а цепочка решений</h2>
      <p className={styles.lead}>Каждый следующий элемент опирается на предыдущий, смысл задает образ, образ определяет носители, носители — цифровую среду, а правила связывают все в систему, которой может пользоваться любой</p>
      <ol>{anatomy.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
    </section>
    <section className={`${styles.container} ${styles.ecosystem}`} id="about">
      <p className={styles.eyebrow}>ЭКОСИСТЕМА</p>
      <h2>ART работает вместе с WEB и SYSTEM</h2>
      <p className={styles.lead}>Так бренд становится не просто красивым, а встроенным в реальные процессы бизнеса: продажи, маркетинг, клиентский сервис и цифровую инфраструктуру.</p>
      <div className={styles.ecosystemGrid}>
        <article className={styles.artCard}><h3>ART</h3><p>Создаёт визуальную основу бренда: стиль, правила, дизайн-систему и коммуникацию.</p></article>
        <article className={styles.webCard}><h3>WEB <small>САЙТЫ И ИНТЕРФЕЙСЫ</small></h3><p>Переносит визуальную систему в сайт, интернет-магазин, личный кабинет или платформу.</p></article>
        <article className={styles.systemCard}><h3>SYSTEM <small>CRM И АВТОМАТИЗАЦИЯ</small></h3><p>Интегрирует digital-продукт с CRM, бизнес-процессами, аналитикой и внутренними системами.</p></article>
      </div>
    </section>
    <WorkProcess />
    <section className={`${styles.container} ${styles.video}`} aria-label="Видео">
      <h2>Лучше один раз увидеть, чем сто раз прочитать</h2>
      <div />
    </section>
    <LeadForm variant="laravel" classes={{
      section: shared.contact, inner: `${shared.container} ${shared.contactGrid}`,
      info: shared.contactInfo, title: shared.contactTitle, benefits: shared.benefits,
      brand: shared.contactBrand, mascot: shared.contactMascot, mark: shared.contactMark,
      panel: shared.desktopForm, mobileForm: shared.mobileForm,
      mobileMascot: shared.mobileMascot, mobilePanel: shared.mobilePanel,
    }} title="Расскажите о вашем проекте"
      lead="Заполните форму — свяжемся в течение одного рабочего дня и предложим решение под ваши задачи."
      benefits={[
        { title: 'Расчёт за 24 часа', description: 'Ответим с предварительной оценкой стоимости и сроков' },
        { title: 'Бесплатная консультация', description: 'Первый созвон — без оплаты и обязательств' },
        { title: 'Любим сложные проекты', description: 'Нестандартная задача? Расскажите — разберёмся вместе' },
      ]}
      mobileTitle="Старт проекта" mobileLead="Любим интересные, сложные проекты и собачек!"
      packageOptions={levelsForForm} />
    <h2 className={`${styles.container} ${styles.videoCaption}`}>Лучше один раз увидеть,<br /> чем сто раз прочитать</h2>
  </div>;
}

const levelsForForm = ['Айдентика', 'Бренд-платформа', 'Дизайн-система'];
