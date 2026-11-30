import Reviews from '@/components/sections/Reviews';
import ShowMore from '@/components/sections/ShowMore';
import { competencies, reviews } from './content';
import styles from './page.module.scss';

export default function Proof() {
  return (
    <div className={styles.proof}>
      <section className={styles.section} aria-labelledby="competencies-title">
        <div className={styles.container}>
          <h2 className={styles.heading} id="competencies-title">
            Компетенции:
          </h2>
          <ul className={styles.competencies}>
            {competencies.map((item, index) => (
              <li key={item} className={index >= 4 ? styles.extraCompetency : undefined}>
                {item}
              </li>
            ))}
          </ul>
          <ShowMore
            classes={{
              more: styles.moreCompetencies,
              open: styles.openLabel,
              close: styles.closeLabel,
              list: styles.competencies,
            }}
          >
            {competencies.slice(4).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ShowMore>
        </div>
      </section>
      <Reviews
        reviews={reviews.map((review, index) => ({
          ...review,
          tag: 'Айдентика',
          featured: index === 0,
          mobileMore: index === 2,
        }))}
        classes={{
          section: `${styles.section} ${styles.reviewsSection}`,
          inner: styles.container,
          title: styles.heading,
          grid: styles.reviews,
          card: styles.review,
          featured: styles.reviewFeatured,
          desktopOnly: styles.extraReview,
          tag: styles.reviewTag,
          quote: styles.quote,
          avatar: styles.avatar,
          logo: styles.reviewLogo,
          more: styles.moreReviews,
          moreOpen: styles.openLabel,
          moreClose: styles.closeLabel,
        }}
        semanticAuthor
      />
    </div>
  );
}
