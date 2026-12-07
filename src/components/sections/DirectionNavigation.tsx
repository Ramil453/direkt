'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './DirectionNavigation.module.scss';

const directions = [
  { label: 'Web', href: '/web' },
  { label: 'Art', href: '/art' },
  { label: 'System', href: '/system' },
];

const technologies = [
  { label: 'Tilda', href: '/web/tilda' },
  { label: '1С-Битрикс', href: '/web/bitrix' },
  { label: 'Laravel', href: '/web/Laravel' },
  { label: 'PWA', href: '/web/pwa' },
  { label: 'APK', href: '/web/apk' },
];

function isCurrentPath(pathname: string, href: string) {
  return pathname.replace(/\/$/, '') === href;
}

function isCurrentSection(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function DirectionNavigation() {
  const pathname = usePathname() ?? '';

  return (
    <nav className={styles.nav} id="directions" aria-label="Направления">
      <p className={styles.heading}>Направления</p>
      <div className={styles.row}>
        {directions.map((item) => {
          const current = isCurrentSection(pathname, item.href);

          return (
            <Link
              className={`${styles.item} ${current ? styles.active : ''}`}
              href={item.href}
              key={item.href}
              aria-current={isCurrentPath(pathname, item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
      <div className={styles.row}>
        {technologies.map((item) => {
          const current = isCurrentPath(pathname, item.href);

          return (
            <Link
              className={`${styles.item} ${current ? styles.active : ''}`}
              href={item.href}
              key={item.href}
              aria-current={current ? 'page' : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
