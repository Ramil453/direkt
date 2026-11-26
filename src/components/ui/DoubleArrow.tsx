import styles from './DoubleArrow.module.scss';

export type ArrowDirection = 'down' | 'left' | 'right';

type DoubleArrowProps = {
  className?: string;
  direction?: ArrowDirection;
  size?: 'base' | 'hero';
};

export default function DoubleArrow({
  className = '',
  direction = 'down',
  size = 'base',
}: DoubleArrowProps) {
  return (
    <span
      className={`${styles.arrow} ${styles[direction]} ${size === 'hero' ? styles.heroSize : ''} ${className}`}
      aria-hidden="true"
    >
      <span className={styles.segment} />
      <span className={styles.segment} />
    </span>
  );
}