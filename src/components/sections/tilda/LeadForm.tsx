import { benefits, mobileCopy, packs } from '@/features/tilda/content';
import SharedLeadForm from '../LeadForm';
import styles from './LeadForm.module.scss';

export default function LeadForm() {
  return (
    <SharedLeadForm
      variant="tilda"
      standardAppearance
      classes={styles}
      title="Расскажите о вашем проекте"
      lead="Заполните форму – свяжемся в течение одного рабочего дня и предложим решение под ваши задачи."
      benefits={benefits}
      mobileTitle={mobileCopy.form.title}
      mobileLead={mobileCopy.form.lead}
      packageOptions={packs.map((pack) => pack.title)}
    />
  );
}
