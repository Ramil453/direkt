import Image from 'next/image';
import { advantages } from './content';
import styles from './page.module.scss';

export function Overview() {
  return (
    <section className={`${styles.section} ${styles.overviewSection}`} aria-labelledby="overview-title">
      <div className={styles.container}>
        <h2 className={styles.heading} id="overview-title">
          PWA как быстрый путь к мобильному сервису
        </h2>
        <div className={styles.overview}>
          <div>
            <p>
              Создаём PWA-приложения для клиентов, партнёров и сотрудников: от мобильных кабинетов
              до сервисов и интерфейсов для существующих платформ.
            </p>
            <p>Подберём формат решения под ваш сценарий, процессы и состав функций.</p>
            <p>
              Итоговая стоимость зависит от интеграций, ролей пользователей и глубины мобильной
              логики.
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

export function Advantages() {
  return (
    <section className={styles.section} aria-labelledby="advantages-title">
      <div className={styles.container}>
        <h2 className={styles.heading} id="advantages-title">
          Почему PWA выбирают для бизнеса
        </h2>
        <ul className={styles.advantages}>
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
