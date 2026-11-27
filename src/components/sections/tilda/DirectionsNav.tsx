import type { DirectionLink } from '@/features/tilda/types';
import styles from './DirectionsNav.module.scss';

type Props = { directions: DirectionLink[]; technologies: DirectionLink[] };

function NavItem({ item }: { item: DirectionLink }) {
  const className = item.active ? `${styles.item} ${styles.active}` : styles.item;

  // Без href страницы пока нет — рендерим как подпись, чтобы не вести на 404
  if (!item.href) {
    return <span className={className}>{item.label}</span>;
  }

  return (
    <a className={className} href={item.href} aria-current={item.active ? 'page' : undefined}>
      {item.label}
    </a>
  );
}

export default function DirectionsNav({ directions, technologies }: Props) {
  return (
    <nav className={styles.nav} id="directions" aria-label="Направления">
      <p className={`${styles.item} ${styles.active} ${styles.heading}`}>Направления</p>
      <div className={styles.row}>
        {directions.map((item) => (
          <NavItem key={item.label} item={item} />
        ))}
      </div>
      <div className={styles.row}>
        {technologies.map((item) => (
          <NavItem key={item.label} item={item} />
        ))}
      </div>
    </nav>
  );
}
