import { reviews } from '@/features/tilda/content';
import SharedReviews from '../Reviews';
import styles from './Reviews.module.scss';

export default function Reviews() {
  return <SharedReviews reviews={reviews} classes={styles} />;
}
