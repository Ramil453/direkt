import { why, whyCards } from '@/features/bitrix/content';
import Principles from '../Principles';
import styles from './WhyBitrix.module.scss';

export default function WhyBitrix() {
  return (
    <Principles
      title={why.title}
      headingId="why-title"
      lead={why.lead}
      items={whyCards}
      classes={styles}
      appearance="bitrix"
    />
  );
}
