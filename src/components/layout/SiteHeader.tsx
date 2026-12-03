import Image from 'next/image';
import Link from 'next/link';
import SiteMenu from './SiteMenu';
import styles from './SiteHeader.module.scss';

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/" aria-label="Direkt Ink — главная">
        <Image
          className={styles.brandLogo}
          src="/images/logo.png"
          alt=""
          width={280}
          height={52}
          priority
        />
      </Link>
      <SiteMenu />
    </header>
  );
}
