import Image from 'next/image';
import { reviews } from '@/features/bitrix/content';
import type { Review } from '@/features/bitrix/types';
import styles from './Reviews.module.scss';

function ReviewCard({ review, className = '' }: { review: Review; className?: string }) {
  return (
    <li className={`${styles.card} ${review.featured ? styles.featured : ''} ${className}`}>
      <figure className={styles.figure}>
        <span className={styles.tag}>{review.tag}</span>
        <span className={styles.quote} aria-hidden="true">
          ”
        </span>
        <blockquote className={styles.text}>{review.text}</blockquote>
        <figcaption className={styles.author}>
          <span className={styles.avatar} aria-hidden="true">
            {review.initials}
          </span>
          <span>
            <span className={styles.name}>{review.name}</span>
            <span className={styles.role}>{review.role}</span>
          </span>
          <Image
            className={styles.logo}
            src={review.logo.src}
            alt={review.logo.alt}
            width={review.logo.width}
            height={review.logo.height}
          />
        </figcaption>
      </figure>
    </li>
  );
}

export default function Reviews() {
  const extra = reviews[2];

  return (
    <section className={styles.section} aria-labelledby="reviews-title">
      <div className={styles.inner}>
        <h2 className={styles.title} id="reviews-title">
          Отзывы
        </h2>
        <ul className={styles.grid}>
          {reviews.map((review) => (
            <ReviewCard
              key={review.name}
              review={review}
              className={review === extra ? styles.desktopOnly : ''}
            />
          ))}
        </ul>
        <details className={styles.more}>
          <summary className={styles.moreButton}>
            <span className={styles.moreOpen}>Смотреть еще</span>
            <span className={styles.moreClose}>Свернуть</span>
          </summary>
          <ul className={styles.moreList}>
            <ReviewCard review={extra} />
          </ul>
        </details>
      </div>
    </section>
  );
}
