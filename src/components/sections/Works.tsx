import Image from 'next/image';
import type { Project } from '@/features/projects/types';
import styles from './Works.module.scss';

const directionLabels: Record<Project['direction'], string> = {
  art: 'Art',
  web: 'Web',
  system: 'System',
};

function WorkCard({ project }: { project: Project }) {
  const hasPreview = Boolean(project.previewImage) && !project.previewImage.endsWith('/mock-project.svg');

  return (
    <article className={`${styles.card} ${hasPreview ? styles.withPreview : ''}`}>
      {hasPreview && (
        <Image
          className={styles.image}
          src={project.previewImage}
          alt=""
          fill
          sizes="(max-width: 620px) 100vw, 50vw"
          unoptimized
        />
      )}
      <span className={styles.badge}>{directionLabels[project.direction]}</span>
      <div className={styles.mobileTags} aria-label="Категории проекта">
        <span className={styles.mobileTagPrimary}>{directionLabels[project.direction]}</span>
        {project.tags.map((tag) => (
          <span className={styles.mobileTag} key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <h3 className={styles.title}>{project.title}</h3>
    </article>
  );
}

export default function Works({ projects }: { projects: Project[] }) {
  return (
    <section className={styles.works} id="works" aria-labelledby="works-title">
      <div className={styles.inner}>
        <h2 className={styles.heading} id="works-title">
          Работы
        </h2>
        <div className={styles.grid}>
          {projects.map((project) => (
            <WorkCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}