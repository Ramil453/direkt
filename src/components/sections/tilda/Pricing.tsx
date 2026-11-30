import { packs } from '@/features/tilda/content';
import SharedPricing from '../Pricing';
import styles from './Pricing.module.scss';

export default function Pricing() {
  return (
    <SharedPricing
      title="Разработка сайта: цена изготовления, стоимость услуг"
      lead="Стоимость работы рассчитывается индивидуально для каждого заказчика и зависит от сложности проекта и выбранного пакета услуг:"
      packs={packs.map((pack) => ({
        ...pack,
        description: pack.mobile.description,
        mobilePrice: pack.mobile.price,
        mobileAction: { label: pack.mobile.actionLabel, href: '#compare' },
      }))}
      classes={{ ...styles, mobileDescription: styles.mobileText }}
    />
  );
}
