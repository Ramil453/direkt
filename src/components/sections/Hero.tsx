import SiteHeader from '@/components/layout/SiteHeader';
import DoubleArrow from '@/components/ui/DoubleArrow';
import ShowreelButton from '@/components/sections/ShowreelButton';
import Socials from '@/components/ui/Socials/Socials';
import ContactRow from '@/components/ui/ContactRow/ContactRow';
import styles from './Hero.module.scss';

const directions = ['ART', 'WEB', 'SYSTEM'];

export default function Hero() {
  return (
    <section className={styles.hero} id="directions" aria-labelledby="hero-title">
      <div className={styles.content}>
        <SiteHeader />

        <h1 className={styles.title} id="hero-title">
          <span className={styles.desktopTitle}>
            <span>ДОСТАВКА</span>
            <span className={styles.accent}>ЦИФРОВЫХ</span>
            <span>РЕШЕНИЙ ДЛЯ БИЗНЕСА</span>
            <span>И ГОСУДАРСТВА</span>
          </span>
          <span className={styles.mobileTitle}>
            РАЗРАБОТКА ПРОДУКТОВ, ВНЕДРЕНИЕ CRM И ПОДДЕРЖКА IT-СИСТЕМ
          </span>
        </h1>

        <div className={styles.actions}>
          <div className={styles.directions} aria-label="Направления работы">
            {directions.map((direction) => (
              <span className={styles.direction} key={direction}>
                {direction}
              </span>
            ))}
          </div>
          <ShowreelButton />
        </div>

        <div className={styles.bottomRow}>
          <ContactRow />
          <span className={styles.scrollMark} aria-hidden="true">
            <DoubleArrow size="hero" />
          </span>
          <Socials />
        </div>
      </div>
    </section>
  );
}
