'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import styles from './SiteHeader.module.scss';

const navigation = [
  { label: 'Направления', href: '#directions' },
  { label: 'Работы', href: '/#works' },
  { label: 'Продукты', href: '/products' },
  { label: 'Блог', href: '/blog' },
  { label: 'О нас', href: '/about' },
  { label: 'Контакты', href: '#contacts' },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const contactHref = pathname === '/web/bitrix' || pathname === '/web/tilda' ? '#request' : '#contacts';
  const links = navigation.map((item) =>
    item.label === 'Контакты' ? { ...item, href: contactHref } : item,
  );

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
      <nav className={styles.navigation} aria-label="Основная навигация">
        {links.map((item) => item.label === 'Продукты' ? (
          <Link key={item.href} href={item.href}>{item.label}</Link>
        ) : (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
      </nav>
      <button
        className={styles.menuToggle}
        type="button"
        aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={menuOpen}
        aria-controls="mobile-site-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav
        className={`${styles.mobileNavigation} ${menuOpen ? styles.mobileNavigationOpen : ''}`}
        id="mobile-site-navigation"
        aria-label="Основная навигация"
        aria-hidden={!menuOpen}
      >
        {links.map((item) => item.label === 'Продукты' ? (
          <Link href={item.href} key={item.href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>{item.label}</Link>
        ) : (
          <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>{item.label}</a>
        ))}
      </nav>
    </header>
  );
}