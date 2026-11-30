import type { Metadata } from 'next';
import Principles from '@/components/sections/Principles';
import Pricing from '@/components/sections/Pricing';
import LeadForm from './LeadForm';
import { packages, principles } from './content';
import Intro from './Intro';
import Overview from './Overview';
import Stages from './Stages';
import Proof from './Proof';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Web — Laravel',
  description:
    'Личные кабинеты, B2B-порталы и кастомные веб-системы под процессы и бизнес-логику компании.',
};

export default function LaravelPage() {
  return (
    <div className={styles.page}>
      <Intro />

      <Principles
        title="Принципы разработки"
        items={principles.map((item, index) => ({
          number: String(index + 1).padStart(2, '0'),
          title: item.title,
          description: item.text,
        }))}
        classes={{
          section: styles.section,
          inner: styles.container,
          title: `${styles.heading} ${styles.principlesHeading}`,
          grid: styles.principles,
        }}
      />

      <Overview />

      <Stages />

      <Pricing
        title="Разработка сайта: цена изготовления, стоимость услуг"
        lead="Стоимость работы рассчитывается индивидуально для каждого заказчика и зависит от сложности проекта и выбранного пакета услуг:"
        packs={packages.map((item, index) => ({
          ...item,
          id: item.title,
          highlighted: index === 2,
          action: { label: 'Подробнее', href: '#contacts' },
        }))}
        classes={{
          section: styles.section,
          inner: styles.container,
          title: styles.heading,
          lead: styles.pricingLead,
          grid: styles.packages,
          card: styles.package,
          highlighted: styles.packageFeatured,
          mobileDescription: styles.packageDescription,
          footer: styles.packageFooter,
          action: styles.button,
        }}
      />
      <div className={styles.container}>
        <div className={styles.compare}>
          <h2>Сравнить пакеты</h2>
          <span aria-hidden="true">›››</span>
        </div>
      </div>

      <Proof />

      <LeadForm />
    </div>
  );
}
