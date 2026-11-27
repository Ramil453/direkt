import Image from 'next/image';
import { mobileCopy } from '@/features/tilda/content';
import styles from './IdeaToProduct.module.scss';

export default function IdeaToProduct() {
  return (
    <section className={styles.section} aria-labelledby="idea-title">
      <Image
        className={styles.blob}
        src="/images/tilda/blob-idea.webp"
        alt=""
        width={739}
        height={637}
        sizes="320px"
      />
      <div className={styles.inner}>
        <h2 className={styles.title} id="idea-title">
          От идеи до готового продукта
        </h2>
        <div className={styles.body}>
          <div className={styles.text}>
            <p>
              <span className={styles.desktopOnly}>
                Проектируем и запускаем цифровые системы для бизнеса: от сайтов и интернет-магазинов
                до клиентских кабинетов и сложных веб-платформ. Создаём решения с продуманной
                архитектурой и интеграциями для развития вашего бизнеса.
              </span>
              <span className={styles.mobileOnly}>{mobileCopy.idea[0]}</span>
            </p>
            <p>
              <span className={styles.desktopOnly}>
                Реализовали более 150 проектов разного масштаба — от промо-сайтов до сложных
                интегрированных порталов, e-com и b2b/b2c решений
              </span>
              <span className={styles.mobileOnly}>{mobileCopy.idea[1]}</span>
            </p>
          </div>
          <div className={styles.aside}>
            <Image
              className={styles.mascot}
              src="/images/inka.svg"
              alt="Собачка Инка"
              width={471}
              height={455}
              sizes="200px"
            />
            <a className={styles.action} href="#request">
              Заполнить бриф
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
