import { reviews } from '@/features/bitrix/content';
import SharedReviews from '../Reviews';
import styles from './Reviews.module.scss';

export default function Reviews() {
  return (
    <SharedReviews
      reviews={reviews.map((review, index) => ({ ...review, mobileMore: index === 2 }))}
      classes={styles}
    />
  );
}
