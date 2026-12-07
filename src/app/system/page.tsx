import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import LeadForm from '@/components/sections/LeadForm';
import ShowreelButton from '@/components/sections/ShowreelButton';
import WorkProcess from './WorkProcess';
import { logic, platforms, scenarios } from './content';
import shared from '../web/page.module.scss';
import styles from './landing.module.scss';

export const metadata: Metadata = {
  title: 'System — системы для бизнеса',
  description: 'Внедрение CRM и автоматизация бизнес-процессов.',
};

function HeroGraphic() {
  return (
    <div className={styles.heroGraphic} aria-hidden="true">
      <div className={styles.heroSide}><div>ОБРАЩЕНИЯ<small>Все каналы<br />в одном окне</small></div><div>ИНТЕГРАЦИЯ<small>Сервисы и MAX<br />в единой системе</small></div></div>
      <div className={styles.heroCrm}><strong>CRM</strong>{['Новый', 'В работе', 'Завершен', 'На паузе'].map((status) => <div key={status}><i /><span /><small>{status}</small></div>)}</div>
      <div className={styles.heroSide}><div>ПРОЦЕССЫ<small>Автоматизация<br />и контроль задач</small></div><div>БАЗА ЗНАНИЙ<small>Документы<br />и инструкции</small></div></div>
      <div className={styles.heroStats}>{[['1 248', 'Обращений за месяц'], ['86%', 'Выполненных задач'], ['32', 'Активных пользователя'], ['24%', 'Эффективность']].map(([value, label]) => <div key={value}><i /><strong>{value}</strong><small>{label}</small></div>)}</div>
    </div>
  );
}

export default function SystemLanding() {
  return (
    <div className={styles.page}>
      <div className={styles.top} id="directions">
        <div className={styles.header}><SiteHeader /></div>
        <nav className={styles.navigation} aria-label="Направления">
          <p>Направления</p>
          <div><Link href="/web">Web</Link><Link href="/art">Art</Link><Link href="/system" aria-current="page">System</Link></div>
        </nav>
      </div>
      <section className={`${styles.container} ${styles.hero}`}>
        <div className={styles.heroText}>
          <h1>Система,<br className={styles.desktopBreak} /> которая<br className={styles.desktopBreak} /> помнит<br className={styles.desktopBreak} /> ваш <span>бизнес</span></h1>
          <p>Готовые или индивидуальные цифровые системы, в которых ничего не теряется: заявки не теряются, процессы не зависят от людей, а данные работают на рост вашего бизнеса</p>
          <div className={styles.heroTags}>{['CRM', 'Бизнес-процессы', 'Документы', 'Интеграция', 'Автоматизация', 'Аналитика'].map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>
        <HeroGraphic />
      </section>

      <section className={`${styles.container} ${styles.platforms}`} id="products">
        <h2>Три уровня одной системы</h2>
        <p className={styles.lead}>Каждый проект решает свою задачу: от управления продажами и коммуникациями до корпоративной среды и управления бизнес-процессов</p>
        <div className={styles.platformList}>{platforms.map((platform) => (
          <article className={styles.platform} key={platform.name}>
            <h3><a href={platform.href}>{platform.name} <span aria-hidden="true">›</span></a></h3>
            <p>{platform.lead}</p><p>{platform.description}</p>
            <ul>{platform.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}</div>
      </section>

      <section className={`${styles.container} ${styles.scenarioSection}`}>
        <h2>Три ситуации, в которых SYSTEM решает больше, чем CRM</h2>
        <p className={styles.lead}>Чаще всего к нам приходят с одной из трех задач — и в каждой система меняет не только инструмент, а сам способ работы бизнеса</p>
        <div className={styles.scenarios}>{scenarios.map((scenario, index) => (
          <article className={styles.scenario} key={scenario.title}>
            <h3>{scenario.title}</h3>
            <div className={`${styles.diagram} ${styles[`diagram${index}`]}`}>
              <div className={styles.diagramSources}>{scenario.sources.map((source) => <span key={source}>{source}</span>)}</div>
              {index === 0 && <div className={styles.crmDiagram}><b>CRM</b>{[1, 2, 3, 4].map((item) => <i key={item} />)}</div>}
              {index === 1 && <div className={styles.environment}>Единая среда <div><i /><i /><i /><i /></div></div>}
              {index === 2 && <div className={styles.approvalLines} aria-hidden="true"><i /><i /><i /></div>}
            </div>
            <ul className={styles.scenarioTags}>{scenario.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          </article>
        ))}</div>
      </section>

      <section className={`${styles.container} ${styles.logic}`}>
        <h2>Система — это не CRM, а логика процессов и автоматизация решений</h2>
        <p className={styles.lead}>В каждой задаче сайт становится частью системы продаж, маркетинга и управления</p>
        <div className={styles.logicGrid}>{logic.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className={`${styles.container} ${styles.ecosystem}`} id="about">
        <h2>SYSTEM — финал, в котором клиент становится сделкой</h2>
        <p className={styles.lead}>Сайт приводит клиента. Бренд формирует доверие. SYSTEM — это то, что происходит дальше: каждый запрос обрабатывается, автоматизируется и измеряется</p>
        <div className={styles.ecosystemGrid}>
          <article className={styles.systemCard}><h3>SYSTEM <small>CRM И АВТОМАТИЗАЦИЯ</small></h3><p>Интегрирует digital-продукт с CRM, бизнес-процессами, аналитикой и внутренними системами.</p></article>
          <article className={styles.artCard}><h3>ART <small>ДИЗАЙН И СТИЛЬ</small></h3><p>Создаёт визуальную основу бренда: стиль, правила, дизайн-систему и коммуникацию.</p></article>
          <article className={styles.webCard}><h3>WEB <small>САЙТЫ И ИНТЕРФЕЙСЫ</small></h3><p>Переносит визуальную систему в сайт, интернет-магазин, личный кабинет или платформу.</p></article>
        </div>
      </section>
      <WorkProcess />
      <section className={`${styles.container} ${styles.video}`} aria-label="Видеоролик о работе">
        <h2>Лучше один раз<br /> увидеть, чем сто раз<br /> прочитать</h2>
        <ShowreelButton />
        <p>Смотрите кейсы и процесс работы в деле</p>
      </section>
      <LeadForm variant="laravel" standardAppearance classes={{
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
        packageOptions={['amoCRM', 'Битрикс24', 'Pyrus']} />
    </div>
  );
}
