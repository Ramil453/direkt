
import Image from 'next/image';
import styles from './Footer.module.scss';
import Socials from '@/components/ui/Socials/Socials';
import ContactRow from '@/components/ui/ContactRow/ContactRow';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.information}>
          <div className={styles.contactRow}>
            <a
              className={styles.brand}
              href="#directions"
              aria-label="Direkt Ink — в начало страницы"
            >
              <Image
                src="/images/logo.png"
                alt=""
                width={280}
                height={52}
              />
            </a>

            <ContactRow variant="footer" />
          </div>

          <div className={styles.legal}>
            <span>Политика конфиденциальности</span>
            <span>Пользовательское соглашение</span>
          </div>
        </div>

        <div className={styles.actions}>
          <a className={styles.siteMap} href="/sitemap.xml">
            Карта сайта
          </a>
          <Socials />
        </div>
      </div>
    </footer>
  );
}
