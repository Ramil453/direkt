import Image from 'next/image';
import styles from './page.module.scss';

export default function Overview() {
  return (
    <section className={`${styles.section} ${styles.overviewSection}`} aria-labelledby="overview-title">
      <div className={styles.container}>
        <h2 className={styles.heading} id="overview-title">
          От идеи сервиса до рабочей платформы
        </h2>
        <div className={styles.overview}>
          <div>
            <p>
              Создаём личные кабинеты, B2B-порталы, веб-сервисы и цифровые платформы под реальные
              процессы бизнеса. Проектируем архитектуру, реализуем логику, подключаем интеграции и
              готовим систему к росту.
            </p>
            <p>Подберём формат решения под ваши задачи, процессы и масштаб проекта.</p>
            <p>
              Работаем с платформенными проектами разного уровня — от кабинета клиента до сложной
              цифровой системы.
            </p>
          </div>
          <div className={styles.overviewAction}>
            <Image src="/images/inka.svg" width={471} height={455} alt="" />
            <a className={styles.button} href="#contacts">
              Заполнить бриф
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
