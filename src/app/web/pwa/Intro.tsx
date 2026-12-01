import SiteHeader from '@/components/layout/SiteHeader';
import { scenarios, tiers } from './content';
import styles from './page.module.scss';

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
            <a href="/web/pwa" className={styles.active} aria-current="page">
              PWA
            </a>
            <span className={styles.apk}>APK</span>
          </div>
        </nav>
      </div>
      <section className={styles.intro} aria-labelledby="pwa-title">
        <div className={styles.container}>
          <div className={styles.rule} />
          <h1 id="pwa-title">PWA-приложения для бизнеса, сервисов и клиентских сценариев</h1>
          <div className={styles.introText}>
            <p>
              PWA — это web-приложение, которое работает как удобный мобильный сервис: открывается
              через браузер, может устанавливаться на устройство, поддерживает push-уведомления и
              дает быстрый доступ к функциям системы.
            </p>
            <p>
              Подходит для компаний, которым нужен мобильный формат сервиса без разработки
              отдельного native-приложения на первом этапе.
            </p>
          </div>
          <ul className={styles.apps}>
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
      </section>
      <section className={styles.section} aria-labelledby="scenarios-title">
        <div className={styles.container}>
          <h2 className={styles.heading} id="scenarios-title">
            Когда PWA подходит лучше всего
          </h2>
          <ul className={styles.scenarios}>
            {scenarios.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
          <ul className={styles.tiers}>
            {tiers.map((item) => (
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
