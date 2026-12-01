import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import ShowreelButton from '@/components/sections/ShowreelButton';
import heroImage from './assets/hero.svg';
import { levels, scenarios, stacks, stages } from './content';
import styles from './page.module.scss';

const heroStages = ['ИДЕЯ', 'UX / СТРУКТУРА', 'UI / ДИЗАЙН', 'РАЗРАБОТКА', 'ИНТЕГРАЦИИ', 'АНАЛИТИКА', 'ЦИФРОВОЙ ПРОДУКТ'];
const tags = [
  ['Личные кабинеты', '/web/Laravel'], ['1С-Битрикс', '/web/bitrix'],
  ['CRM-интеграции', '/web/bitrix'], ['Tilda', '/web/tilda'],
  ['Интернет-магазины', '/web/bitrix'], ['Android', '/web/apk'], ['PWA', '/web/pwa'],
];

export function Intro() {
  return (
    <div className={styles.hero} id="directions">
      <div className={styles.header}><SiteHeader /></div>
      <nav className={styles.directions} aria-label="Направления">
        <p>Направления</p>
        <div><a href="/web" aria-current="page">Web</a><Link href="/#directions">Art</Link><Link href="/#directions">System</Link></div>
      </nav>
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div className={styles.heroText}>
          <h1>Сайт<br />которым<br /><span>живет</span><br />ваш бизнес<br />в сети</h1>
          <p>Проектируем и разрабатываем цифровые продукты, которые привлекают клиентов, обрабатывают заявки и передают данные в CRM, аналитику и бизнес-системы.</p>
          <div className={styles.heroTags}>{tags.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</div>
        </div>
        <ol className={styles.heroStages}>
          {heroStages.map((stage, index) => <li key={stage}><span>{index === 6 ? 'W' : `0${index + 1}`}</span>{stage}</li>)}
        </ol>
        <Image className={styles.heroImage} src={heroImage} alt="" priority />
      </div>
    </div>
  );
}

export function Stacks() {
  return (
    <section className={`${styles.container} ${styles.stacks}`} aria-labelledby="stacks-title">
      <h2 id="stacks-title">Три стека одной экспертизы</h2>
      <p className={styles.sectionLead}>Не навязываем - подбираем стек под задачу. У каждого инструмента своя зона применимости: нарушить границы значит переплатить или получить систему с ограничениями</p>
      <div className={styles.stackList}>
        {stacks.map((stack) => (
          <article className={styles.stack} key={stack.name}>
            <div className={styles.stackText}>
              <h3><a href={stack.href}>{stack.name}<span aria-hidden="true">›</span></a></h3>
              <p>{stack.tagline}</p><p className={styles.muted}>{stack.description}</p>
              <ul>{stack.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <Image className={styles.stackImage} src={stack.image} alt="" />
          </article>
        ))}
      </div>
    </section>
  );
}

export function Levels() {
  return (
    <section className={`${styles.container} ${styles.box}`} id="products" aria-labelledby="levels-title">
      <h2 id="levels-title">Три уровня цифрового продукта</h2>
      <div className={styles.levels}>
        {levels.map((level, index) => (
          <article className={styles.level} key={level.label}>
            <p className={styles.levelLabel}><span>0{index + 1}</span> {level.label}</p>
            <h3>{level.title}</h3><p className={styles.muted}>{level.description}</p>
            <div className={`${styles.levelGraphic} ${styles[`levelGraphic${index}`]}`} aria-hidden="true"><i /><i /><i /><i /></div>
            <ul>{level.items.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className={styles.levelLink} href={level.href} aria-label={`Подробнее: ${level.title}`}>→</a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Scenarios() {
  return (
    <section className={`${styles.container} ${styles.box}`} aria-labelledby="scenarios-title">
      <h2 id="scenarios-title">WEB решает больше, чем просто создание сайта</h2>
      <p className={styles.boxLead}>В каждой задаче сайт становится частью системы продаж, маркетинга и управления</p>
      <div className={styles.scenarios}>
        {scenarios.map((scenario, index) => (
          <article className={styles.scenario} key={scenario.title}>
            <span className={styles.number}>0{index + 1}</span>
            <div><h3>{scenario.title}</h3><p>{scenario.description}</p></div>
            <ul>{scenario.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Ecosystem() {
  const items = [['ART', 'Создаёт визуальную систему бренда'], ['WEB', 'Превращает бренд в цифровой продукт'], ['SYSTEM', 'Интегрирует продукт с бизнес-процессами']];
  const chain = ['Бренд-стратегия', 'Дизайн-система', 'Веб-продукт', 'CRM / API', 'Процессы', 'Аналитика'];
  return (
    <section className={`${styles.container} ${styles.box} ${styles.ecosystem}`} id="about" aria-labelledby="ecosystem-title">
      <h2 id="ecosystem-title">ART + WEB + SYSTEM</h2>
      <p className={styles.boxLead}>Единая экосистема для роста бизнеса</p>
      <div className={styles.ecosystemCards}>{items.map(([name, text]) => <article key={name}><h3>{name}</h3><p>{text}</p></article>)}</div>
      <ol className={styles.chain}>{chain.map((item) => <li key={item}>{item}</li>)}</ol>
    </section>
  );
}

export function Process() {
  return (
    <section className={`${styles.container} ${styles.process}`} aria-labelledby="process-title">
      <h2 id="process-title">Как мы проектируем цифровые продукты</h2>
      <ol>{stages.map(([title, text]) => <li key={title}><span aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}</ol>
      <div className={styles.video}><ShowreelButton /></div>
    </section>
  );
}
