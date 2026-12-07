import type { Metadata } from 'next';
import LeadForm from '@/components/sections/LeadForm';
import { Intro, Stacks, Levels, Scenarios, Ecosystem, Process } from './WebSections';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Web — разработка цифровых продуктов',
  description: 'Разработка сайтов, сложных веб-сервисов и личных кабинетов.',
};

export default function WebPage() {
  return (
    <div className={styles.page}>
      <Intro />
      <Stacks />
      <Levels />
      <Scenarios />
      <Ecosystem />
      <Process />
      <LeadForm
        variant="laravel"
        standardAppearance
        classes={{
          section: styles.contact, inner: `${styles.container} ${styles.contactGrid}`,
          info: styles.contactInfo, title: styles.contactTitle, benefits: styles.benefits,
          brand: styles.contactBrand, mascot: styles.contactMascot, mark: styles.contactMark,
          panel: styles.desktopForm, mobileForm: styles.mobileForm,
          mobileMascot: styles.mobileMascot, mobilePanel: styles.mobilePanel,
        }}
        title="Расскажите о вашем проекте"
        lead="Заполните форму — свяжемся в течение одного рабочего дня и предложим решение под ваши задачи."
        benefits={[
          { title: 'Расчёт за 24 часа', description: 'Ответим с предварительной оценкой стоимости и сроков' },
          { title: 'Бесплатная консультация', description: 'Первый созвон — без оплаты и обязательств' },
          { title: 'Любим сложные проекты', description: 'Нестандартная задача? Расскажите — разберёмся вместе' },
        ]}
        mobileTitle="Старт проекта"
        mobileLead="Любим интересные, сложные проекты и собачек!"
        packageOptions={['Tilda', '1С-Битрикс', 'Laravel']}
      />
    </div>
  );
}
