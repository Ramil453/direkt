import Image from 'next/image';
import { advantages } from './content';
import styles from '../pwa/page.module.scss';
import apk from './page.module.scss';

export function Overview() {
  return (
    <section
      className={`${styles.section} ${styles.overviewSection}`}
      aria-labelledby="overview-title"
    >
      <div className={styles.container}>
        <h2 className={styles.heading} id="overview-title">
          <span className={apk.desktop}>Android-приложение как мобильный инструмент бизнеса</span>
          <span className={apk.mobile}>От идеи до готового продукта</span>
        </h2>
        <div className={styles.overview}>
          <div>
            <div className={apk.desktop}>
              <p>
                Создаём Android-приложения для клиентов, партнёров и сотрудников: от мобильных
                кабинетов до сервисов и приложений для действующих платформ.
              </p>
              <p>Подберём формат решения под ваш сценарий, процессы и состав функций.</p>
              <p>
                Итоговая стоимость зависит от интеграций, ролей пользователей и глубины мобильной
                логики.
              </p>
            </div>
            <div className={apk.mobile}>
              <p>
                Создаём решения, заточенные под задачи бизнеса: от лендингов и микросайтов до
                сложных e-commerce платформ и клиентских порталов. Разрабатываем кастомную
                функциональность, обеспечиваем безопасность и удобство.
              </p>
              <p>
                Выполнили свыше 150 проектов различной сложности: от простых сайтов-визиток до
                многостраничных интегрированных веб-порталов и интернет-магазинов.
              </p>
            </div>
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

export function Advantages() {
  return (
    <section className={styles.section} aria-labelledby="advantages-title">
      <div className={styles.container}>
        <h2 className={styles.heading} id="advantages-title">
          Почему Android / APK выбирают для бизнеса
        </h2>
        <ul className={`${styles.advantages} ${apk.advantages}`}>
          {advantages.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
