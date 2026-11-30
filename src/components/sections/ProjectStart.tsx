import Image from 'next/image';
import LeadFormFields from './LeadFormFields';
import styles from './ProjectStart.module.scss';

export default function ProjectStart() {
  return (
    <section className={styles.section} id="contacts" aria-labelledby="project-start-title">
      <div className={styles.panel}>
        <div className={styles.mascot}>
          <Image
            className={styles.mascotImage}
            src="/images/inka.svg"
            alt="Собачка Инка"
            width={471}
            height={455}
            sizes="(max-width: 640px) 140px, (max-width: 900px) 24vw, 340px"
          />
        </div>

        <div className={styles.content}>
          <h2 className={styles.title} id="project-start-title">
            Старт проекта
          </h2>
          <p className={styles.description}>Любим интересные, сложные проекты и собачек!</p>
          <LeadFormFields compact variant="home" />
        </div>
      </div>
    </section>
  );
}
