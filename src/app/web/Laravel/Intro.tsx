import SiteHeader from '@/components/layout/SiteHeader';
import { tiers } from './content';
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
            <a className={styles.active} href="/web/Laravel" aria-current="page">
              Laravel
            </a>
            <a href="/web/pwa">PWA</a>
            <a href="/web/apk">APK</a>
          </div>
        </nav>
      </div>

      <section className={styles.intro} aria-labelledby="laravel-title">
        <div className={styles.container}>
          <div className={styles.rule} />
          <h1 id="laravel-title">
            Личные кабинеты, B2B-порталы и кастомные веб-системы под процессы и бизнес-логику
            компании
          </h1>
          <p className={styles.introLead}>
            Подходит для проектов, где нужен не просто сайт, а цифровой сервис с ролями, доступами,
            интеграциями и возможностью масштабирования
          </p>
          <ul className={styles.tiers}>
            {tiers.map((tier) => (
              <li key={tier.title}>
                <h2>{tier.title}</h2>
                <p>{tier.text}</p>
              </li>
            ))}
          </ul>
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
    </>
  );
}
