import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import styles from './not-found.module.scss';

export default function NotFound() {
  return (
    <div className={styles.page} id="directions">
      <div className={styles.header}>
        <SiteHeader />
      </div>
      <section className={styles.content} aria-labelledby="not-found-title">
        <Image
          className={styles.illustration}
          src="/images/404.svg"
          alt=""
          width={836}
          height={500}
          priority
        />
        <h1 id="not-found-title"><span className={styles.srOnly}>Ошибка 404. </span>Такой страницы не найдено</h1>
        <Link className={styles.home} href="/">Вернуться на главную</Link>
      </section>
    </div>
  );
}
