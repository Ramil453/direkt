import SiteHeader from '@/components/layout/SiteHeader';
import DoubleArrow from '@/components/ui/DoubleArrow';
import ShowreelButton from '@/components/sections/ShowreelButton';
import Socials from '@/components/ui/Socials/Socials';
import ContactRow from '@/components/ui/ContactRow/ContactRow';
import HeroWord from './HeroWord';
import styles from './Hero.module.scss';

const directions = ['ART', 'WEB', 'SYSTEM'];
const links = ['/art', '/web', '/system']

export default function Hero() {
  return (
    <section className={styles.hero} id="directions" aria-labelledby="hero-title">
      <div className={styles.content}>
        <SiteHeader />

        <h1 className={styles.title} id="hero-title">
          <span className={styles.desktopTitle}>
            <span>ДОСТАВКА</span>
            <HeroWord />
            <span>РЕШЕНИЙ ДЛЯ БИЗНЕСА</span>
            <span>И ГОСУДАРСТВА</span>
          </span>
        </h1>

        <div className={styles.actions}>
          <div className={styles.directions} aria-label="Направления работы">
            {directions.map((direction, index) => (
              <a href={links[index]} key={direction}>
                <span className={styles.direction} key={direction}>
                  {direction}
                </span>
              </a>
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
