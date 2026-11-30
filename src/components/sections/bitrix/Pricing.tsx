import { packs, pricing } from '@/features/bitrix/content';
import SharedPricing from '../Pricing';
import styles from './Pricing.module.scss';

export default function Pricing() {
  return (
    <SharedPricing
      title={pricing.title}
      lead={pricing.lead}
      packs={packs.map((pack) => ({
        ...pack,
        description: pack.mobileDescription,
        action: { label: 'Подробнее', href: '#request' },
      }))}
      classes={styles}
      expandableMobileFeatures
    />
  );
}
