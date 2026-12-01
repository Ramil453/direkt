import SiteHeader from '@/components/layout/SiteHeader';
import { tiers } from '../pwa/content';
import { scenarios } from './content';
import styles from '../pwa/page.module.scss';
import apk from './page.module.scss';

export default function Intro() {
  return (
    <>
      <div className={styles.top}>
        <div className={styles.header}>
          <SiteHeader />
        </div>
        <nav className={styles.nav} id="directions" aria-label="Направления">
          <p>Направления</p>
          <div>
            <span className={styles.active}>Web</span>
            <span>Art</span>
            <span>System</span>
          </div>
          <div>
            <a href="/web/tilda">Tilda</a>
            <a href="/web/bitrix">1С-Битрикс</a>
            <a href="/web/Laravel">Laravel</a>
            <a href="/web/pwa">PWA</a>
            <a href="/web/apk" className={styles.active} aria-current="page">
              APK
            </a>
          </div>
        </nav>
      </div>
      <section className={styles.intro} aria-labelledby="apk-title">
        <div className={styles.container}>
          <div className={styles.rule} />
          <h1 id="apk-title">Android-приложения для бизнеса, сервисов и мобильных сценариев</h1>
          <div className={styles.introText}>
            <p>
              Android-приложение — это мобильное решение для смартфонов и планшетов на Android,
              которое позволяет реализовать удобный интерфейс, рабочие сценарии, доступ к данным,
              уведомления и интеграции с внутренними и внешними системами.
            </p>
            <p>
              Подходит для компаний, которым нужен мобильный инструмент для клиентов, партнёров или
              сотрудников с более глубокой логикой работы на Android-устройствах.
            </p>
          </div>
          <div className={apk.introCards}>
            <ul className={`${styles.tiers} ${apk.tiers}`}>
              {tiers.map((item) => (
                <li key={item.title}>
                  <h2>{item.title}</h2>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
            <ul className={`${styles.apps} ${apk.apps}`}>
              <li>
                <h2>PWA-приложения</h2>
                <p>
                  Приложения на базе web-технологий: мобильный интерфейс, быстрый запуск,
                  push-уведомления и удобный доступ с любого устройства.
                </p>
              </li>
              <li>
                <h2>Android/APK-приложения</h2>
                <p>
                  Android-приложения для бизнеса: мобильный интерфейс, интеграция с цифровой
                  инфраструктурой, push-уведомления и установка через APK.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="scenarios-title">
        <div className={styles.container}>
          <h2 className={styles.heading} id="scenarios-title">
            Когда Android-приложение подходит лучше всего
          </h2>
          <ul className={`${styles.scenarios} ${apk.scenarios}`}>
            {scenarios.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
