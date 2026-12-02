import Image from 'next/image';
import type { ReactNode } from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import styles from './system.module.scss';
import shared from '../web/pwa/page.module.scss';

type Direction = { title: string; description: string; mobileDescription?: string; href?: string };

export function SystemIntro({ directions, active, mobileLabel }: {
  directions: readonly Direction[];
  active: string;
  mobileLabel?: string;
}) {
  return (
    <>
      <div className={`${shared.top} ${styles.top}`}>
        <div className={`${shared.header} ${styles.header}`}><SiteHeader /></div>
        <nav className={shared.nav} id="directions" aria-label="Направления">
          <p>Направления</p>
          <div>
            <a href="/web">Web</a><span>Art</span><span className={shared.active}>System</span>
          </div>
          <div>
            {directions.map((item) => (
              item.title === active
                ? <span className={shared.active} aria-current="page" key={item.title}>{item.title}</span>
                : item.href
                  ? <a href={item.href} key={item.title}>{item.title}</a>
                  : <span key={item.title}>{item.title}</span>
            ))}
          </div>
        </nav>
      </div>
      <section className={`${shared.intro} ${styles.intro}`} aria-labelledby="system-title">
        <div className={shared.container}>
          <div className={shared.rule} />
          <h1 id="system-title">Внедряем системы, которые работают на бизнес</h1>
          <div className={shared.introText}>
            <p>Подбираем и внедряем цифровые системы под реальные процессы компании: продажи, клиентский сервис, внутренние заявки, согласования, документооборот и управление командой</p>
            <p>Запускаем решения разного уровня — от быстрого старта CRM для отдела продаж до комплексной XRM- и BPM-архитектуры для управления компанией.</p>
          </div>
          <ul className={styles.directions}>
            {directions.map((item) => (
              <li key={item.title} className={item.title === active ? styles.current : undefined}>
                <h2>{item.title}</h2>
                {item.mobileDescription ? (
                  <>
                    <p className={styles.desktopOnly}>{item.description}</p>
                    <p className={styles.mobileOnly}>{item.mobileDescription}</p>
                  </>
                ) : <p>{item.description}</p>}
              </li>
            ))}
          </ul>
          {mobileLabel && <p className={styles.mobileDirectionLabel}>{mobileLabel}</p>}
        </div>
      </section>
    </>
  );
}

export function SystemOverview() {
  return (
    <section className={`${shared.section} ${shared.overviewSection}`} aria-labelledby="overview-title">
      <div className={shared.container}>
        <h2 className={shared.heading} id="overview-title">От хаоса в процессах к управляемой системе</h2>
        <div className={shared.overview}>
          <div>
            <p>Проектируем и внедряем CRM, XRM и BPM-системы для бизнеса: от быстрого запуска отдела продаж до комплексной автоматизации клиентских, внутренних и управленческих процессов.</p>
            <p>Мы помогаем компаниям связать заявки, клиентов, задачи, коммуникации, документы, согласования и аналитику в единую систему, где каждый процесс имеет владельца, статус, срок и понятный результат.</p>
          </div>
          <div className={shared.overviewAction}>
            <Image src="/images/inka.svg" width={471} height={455} alt="" />
            <a className={shared.button} href="#contacts">Заполнить бриф</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SystemCompetencies({
  items,
  logo,
  mobile,
}: {
  items: readonly string[];
  logo: { src: string; alt: string };
  mobile: ReactNode;
}) {
  return (
    <>
      <section className={`${shared.section} ${styles.desktopCompetencies}`} aria-labelledby="system-competencies-title">
        <div className={shared.container}>
          <h2 className={shared.heading} id="system-competencies-title">Компетенции:</h2>
          <ul className={styles.competencies}>
            {items.map((item) => (
              <li key={item}>
                <Image src={logo.src} width={120} height={48} alt={logo.alt} />
                <strong>{item}</strong>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className={styles.mobileCompetencies}>{mobile}</div>
    </>
  );
}
