import { benefits, lead, packs } from '@/features/bitrix/content';
import SharedLeadForm from '../LeadForm';
import styles from './LeadForm.module.scss';

export default function LeadForm() {
  return (
    <SharedLeadForm
      variant="bitrix"
      standardAppearance
      classes={styles}
      title={lead.title}
      lead={lead.text}
      benefits={benefits}
      mobileTitle="Старт проекта"
      mobileLead="Любим интересные, сложные проекты и собачек!"
      packageOptions={packs.map((pack) => pack.title)}
    />
  );
}
