import SiteHeader from '@/components/layout/SiteHeader';
import DirectionNavigation from '@/components/sections/DirectionNavigation';
import { appTypes, intro, tiers } from '@/features/bitrix/content';
import styles from './Intro.module.scss';

export default function Intro() {
  return (
    <>
      <div className={styles.top}>
        <div className={styles.headerWrap}>
          <SiteHeader />
        </div>
        <DirectionNavigation />
      </div>

      <section className={styles.intro} aria-labelledby="bitrix-title">
        <div className={styles.inner}>
          <span className={styles.rule} aria-hidden="true" />
          <h1 className={styles.title} id="bitrix-title">
            <span className={styles.desktopCopy}>{intro.title}</span>
            <span className={styles.mobileCopy}>
              1С Битрикс: разработка сайтов для бизнеса и государства
            </span>
          </h1>
          <p className={`${styles.lead} ${styles.desktopCopy}`}>{intro.lead}</p>
          <div className={`${styles.lead} ${styles.mobileCopy}`}>
            <p>
              Direkt Ink создает сайты, которые продвигают компании и привлекают клиентов. Создание
              сайта — творческий процесс формирования привлекательного образа компании и
              выстраивания пространства для её взаимодействия с клиентами.
            </p>
            <p>
              <i>
                Выполнили свыше 150 проектов различной сложности: от простых сайтов-визиток до
                многостраничных интегрированных веб-порталов и интернет-магазинов.
              </i>
            </p>
          </div>

          <ul className={styles.tiers}>
            {tiers.map((tier) => (
              <li
                key={tier.title}
                className={`${styles.tier} ${tier.featured ? styles.featured : ''}`}
              >
                <h2 className={styles.tierTitle}>{tier.title}</h2>
                <p className={styles.tierText}>{tier.description}</p>
              </li>
            ))}
          </ul>

          <ul className={styles.apps}>
            {appTypes.map((type, index) => (
              <li key={type} className={styles.app}>
                <h2 className={styles.appTitle}>{type}</h2>
                <p className={`${styles.appText} ${styles.mobileCopy}`}>
                  {index === 0
                    ? 'Приложения на базе web-технологий: мобильный интерфейс, быстрый запуск, push-уведомления и удобный доступ с любого устройства.'
                    : 'Android-приложения для бизнеса: мобильный интерфейс, интеграция с цифровой инфраструктурой, push-уведомления и установка через APK.'}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
