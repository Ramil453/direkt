import Image from 'next/image';
import { overview } from '@/features/bitrix/content';
import styles from './Overview.module.scss';

export default function Overview() {
  return (
    <section className={styles.section} aria-labelledby="overview-title">
      <div className={styles.inner}>
        <h2 className={styles.title} id="overview-title">
          <span className={styles.desktopCopy}>{overview.title}</span>
          <span className={styles.mobileCopy}>От идеи до готового продукта</span>
        </h2>
        <div className={styles.body}>
          <div className={`${styles.text} ${styles.desktopCopy}`}>
            {overview.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className={`${styles.text} ${styles.mobileCopy}`}>
            <p>
              Создаём решения, заточенные под задачи бизнеса: от лендингов и микросайтов до сложных
              e-commerce платформ и клиентских порталов. Разрабатываем кастомную функциональность,
              обеспечиваем безопасность и удобство.
            </p>
            <p>
              Выполнили свыше 150 проектов различной сложности: от простых сайтов-визиток до
              многостраничных интегрированных веб-порталов и интернет-магазинов.
            </p>
          </div>
          <div className={styles.aside}>
            <Image
              className={styles.mascot}
              src="/images/inka.svg"
              alt="Собачка Инка"
              width={471}
              height={455}
              sizes="220px"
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
