'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './SiteHeader.module.scss';

const navigation = [
  { label: 'Направления', href: '#directions' },
  { label: 'Работы', href: '#works' },
  { label: 'Продукты', href: '#products' },
  { label: 'Блог', href: '#blog' },
  { label: 'О нас', href: '#about' },
  { label: 'Контакты', href: '#contacts' },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#directions" aria-label="Direkt Ink — главная">
        <Image
          className={styles.brandLogo}
          src="/images/logo.png"
          alt=""
          width={280}
          height={52}
          priority
        />
      </a>
      <nav className={styles.navigation} aria-label="Основная навигация">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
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
        {navigation.map((item) => (
          <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}