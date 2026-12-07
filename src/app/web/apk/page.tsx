import type { Metadata } from 'next';
import Principles from '@/components/sections/Principles';
import Stages from '@/components/sections/Stages';
import Pricing from '@/components/sections/Pricing';
import Reviews from '@/components/sections/Reviews';
import Competencies from '@/components/sections/Competencies';
import LeadForm from '@/components/sections/LeadForm';
import { reviews } from '@/features/bitrix/content';
import { stages } from '../pwa/content';
import styles from '../pwa/page.module.scss';
import apk from './page.module.scss';
import Intro from './Intro';
import { Advantages, Overview } from './Overview';
import { packages, principles } from './content';

export const metadata: Metadata = {
  title: 'Web — Android / APK',
  description: 'Android-приложения для бизнеса, сервисов и мобильных сценариев.',
};

export default function ApkPage() {
  return (
    <div className={`${styles.page} ${apk.page}`}>
      <Intro />
      <Principles
        title="Принципы:"
        items={principles}
        classes={{
          section: styles.section,
          inner: styles.container,
          title: styles.heading,
          grid: `${styles.principles} ${apk.principles}`,
        }}
      />
      <Overview />
      <div className={apk.desktopStages}>
        <Stages
          stages={stages.map((title) => ({ title }))}
          classes={{
            section: styles.section,
            inner: styles.container,
            title: styles.heading,
            grid: styles.stages,
          }}
          plain
        />
      </div>
      <Advantages />
      <Pricing
        title="Форматы решений"
        lead=""
        packs={packages.map((item, index) => ({
          ...item,
          description: '',
          highlighted: index === 2,
          action: { label: 'Подробнее', href: '#contacts' },
        }))}
        classes={{
          section: styles.pricingSection,
          inner: styles.container,
          title: styles.heading,
          lead: apk.pricingLead,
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
      <div className={styles.proof}>
        <Reviews
          reviews={reviews.map((review, index) => ({ ...review, mobileMore: index === 2 }))}
          classes={{
            section: `${styles.section} ${styles.reviewsSection}`,
            inner: styles.container,
            title: styles.heading,
            grid: styles.reviews,
            card: styles.review,
            featured: styles.reviewFeatured,
            desktopOnly: styles.extraReview,
            tag: styles.reviewTag,
            quote: styles.quote,
            avatar: styles.avatar,
            logo: styles.reviewLogo,
            more: styles.moreReviews,
            moreOpen: styles.openLabel,
            moreClose: styles.closeLabel,
          }}
          semanticAuthor
        />
        <div className={apk.mobileCompetencies}>
          <Competencies />
        </div>
      </div>
      <LeadForm
        variant="laravel"
        standardAppearance
        classes={{
          section: styles.contact,
          inner: `${styles.container} ${styles.contactGrid}`,
          info: styles.contactInfo,
          title: styles.heading,
          benefits: styles.benefits,
          brand: styles.contactBrand,
          mascot: styles.contactMascot,
          mark: styles.contactMark,
          panel: styles.desktopForm,
          mobileForm: styles.mobileForm,
          mobileMascot: styles.mobileMascot,
          mobilePanel: styles.mobilePanel,
        }}
        title="Расскажите о вашем проекте"
        lead="Заполните форму — свяжемся в течение одного рабочего дня и предложим решение под ваши задачи."
        benefits={[
          {
            title: 'Расчёт за 24 часа',
            description: 'Ответим с предварительной оценкой стоимости и сроков',
          },
          {
            title: 'Бесплатная консультация',
            description: 'Первый созвон — без оплаты и обязательств',
          },
          {
            title: 'Любим сложные проекты',
            description: 'Нестандартная задача? Расскажите — разберёмся вместе',
          },
        ]}
        mobileTitle="Старт проекта"
        mobileLead="Любим интересные, сложные проекты и собачек!"
        packageOptions={packages.map((item) => item.title)}
      />
    </div>
  );
}
