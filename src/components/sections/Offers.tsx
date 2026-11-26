import OfferCarousel from './OfferCarousel';
import styles from './Offers.module.scss';

export default function Offers() {
  return (
    <section className={styles.offers} aria-labelledby="offers-title">
      <div className={styles.inner}>
        <h2 className={styles.title} id="offers-title">
          Специальное предложение
        </h2>
        <OfferCarousel />
      </div>
    </section>
  );
}