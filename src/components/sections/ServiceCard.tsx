import Image from 'next/image';
import DoubleArrow from '@/components/ui/DoubleArrow';
import styles from './Services.module.scss';

type ServiceItem = {
  title: string;
  description: string;
};

export type Service = {
  number: string;
  category: string;
  hasRocket: boolean;
  image: { src: string; width: number; height: number };
  title: string;
  description: string;
  action: string;
  href: string;
  items: ServiceItem[];
};

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className={styles.card}>
      <div className={styles.overview}>
        <div className={styles.eyebrow}>
          <span>{service.number}</span>
          <span className={styles.rule} />
          <span className={styles.category}>
            {service.category}
            {service.hasRocket && (
              <Image className={styles.rocket} src="/images/rocket.svg" alt="" width={13} height={13} />
            )}
          </span>
        </div>
        <h2 className={styles.title}>{service.title}</h2>
        <p className={styles.description}>{service.description}</p>
        <a className={styles.action} href={service.href}>
          {service.action}
          <span aria-hidden="true">»</span>
        </a>
      </div>

      <ol className={styles.items}>
        {service.items.map((item, index) => (
          <li className={styles.item} key={item.title}>
            <div className={styles.itemHeading}>
              <span className={styles.itemNumber}>{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <DoubleArrow className={styles.chevron} direction="right" />
            </div>
            <p>{item.description}</p>
          </li>
        ))}
      </ol>

      <div className={styles.illustration}>
        <Image
          className={styles.illustrationImage}
          src={service.image.src}
          alt=""
          width={service.image.width}
          height={service.image.height}
          sizes="(max-width: 620px) 65vw, (max-width: 900px) 35vw, 22vw"
        />
      </div>
    </article>
  );
}