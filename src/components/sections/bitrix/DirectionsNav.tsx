import { directions, technologies } from '@/features/bitrix/content';
import type { NavItem } from '@/features/bitrix/types';
import styles from './DirectionsNav.module.scss';

function NavLabel({ item }: { item: NavItem }) {
  const className = item.active ? `${styles.item} ${styles.active}` : styles.item;

  // Без href страницы пока нет — подпись, чтобы не вести на 404
  if (!item.href) {
    return <span className={className}>{item.label}</span>;
  }

  return (
    <a className={className} href={item.href} aria-current={item.active ? 'page' : undefined}>
      {item.label}
    </a>
  );
}

export default function DirectionsNav() {
  return (
    <nav className={styles.nav} id="directions" aria-label="Направления">
      <p className={`${styles.item} ${styles.active}`}>Направления</p>
      <div className={styles.row}>
        {directions.map((item) => (
          <NavLabel key={item.label} item={item} />
        ))}
      </div>
      <div className={styles.row}>
        {technologies.map((item) => (
          <NavLabel key={item.label} item={item} />
        ))}
      </div>
    </nav>
  );
}
