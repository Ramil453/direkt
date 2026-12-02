import type { ComponentProps, ReactNode } from 'react';
import Principles from '@/components/sections/Principles';
import Stages from '@/components/sections/Stages';
import Pricing from '@/components/sections/Pricing';
import Reviews from '@/components/sections/Reviews';
import LeadForm from '@/components/sections/LeadForm';
import { reviews } from '@/features/bitrix/content';
import { SystemCompetencies, SystemIntro, SystemOverview } from './SystemSections';
import shared from '../web/pwa/page.module.scss';
import styles from './system.module.scss';

type Props = {
  directions: ComponentProps<typeof SystemIntro>['directions'];
  active: string;
  mobileLabel?: string;
  principles: ComponentProps<typeof Principles>['items'];
  stages: readonly string[];
  packages: ComponentProps<typeof Pricing>['packs'];
} & (
  | {
    competencies: ComponentProps<typeof SystemCompetencies>['items'];
    competencyLogo: ComponentProps<typeof SystemCompetencies>['logo'];
    mobileCompetencies: ComponentProps<typeof SystemCompetencies>['mobile'];
    competencySection?: never;
  }
  | {
    competencySection: ReactNode;
    competencies?: never;
    competencyLogo?: never;
    mobileCompetencies?: never;
  }
);

export default function SystemPage({
  directions, active, mobileLabel, principles, stages, packages, competencies, competencyLogo, mobileCompetencies, competencySection,
}: Props) {
  return (
    <div className={shared.page}>
      <SystemIntro directions={directions} active={active} mobileLabel={mobileLabel} />
      <Principles title="Принципы внедрения:" items={principles} classes={{
        section: shared.section, inner: shared.container, title: shared.heading,
        grid: `${shared.principles} ${styles.principles}`,
      }} />
      <SystemOverview />
      <Stages stages={stages.map((title) => ({ title }))} plain
        title="Этапы внедрения" mobileTitle="Этапы разработки" classes={{
        section: shared.section, inner: shared.container,
        title: shared.heading, grid: shared.stages,
        desktopOnly: styles.desktopOnly, mobileOnly: styles.mobileOnly,
      }} />
      <Pricing
        title="Разработка продукта: цена изготовления, стоимость услуг"
        lead="Стоимость работы рассчитывается индивидуально для каждого заказчика и зависит от сложности проекта и выбранного пакета услуг:"
        packs={packages}
        classes={{
          section: shared.pricingSection, inner: shared.container, title: shared.heading,
          lead: styles.pricingLead, grid: shared.packages, card: `${shared.package} ${styles.package}`,
          highlighted: shared.packageFeatured, mobileDescription: styles.packageDescription,
          footer: shared.packageFooter, action: shared.button, price: styles.price,
          desktopOnly: styles.desktopOnly, mobileOnly: styles.mobileOnly,
        }}
      />
      <div className={shared.container}><div className={shared.compare}><h2>Сравнить пакеты</h2><span aria-hidden="true">›››</span></div></div>
      <Reviews
        reviews={reviews.map((review, index) => ({ ...review, mobileMore: index === 2 }))}
        semanticAuthor
        classes={{
          section: `${shared.section} ${shared.reviewsSection}`, inner: shared.container,
          title: shared.heading, grid: shared.reviews, card: shared.review,
          featured: shared.reviewFeatured, desktopOnly: shared.extraReview, tag: shared.reviewTag,
          quote: shared.quote, avatar: shared.avatar, logo: shared.reviewLogo,
          more: shared.moreReviews, moreOpen: shared.openLabel, moreClose: shared.closeLabel,
        }}
      />
      {competencies && competencyLogo
        ? <SystemCompetencies items={competencies} logo={competencyLogo} mobile={mobileCompetencies} />
        : competencySection}
      <LeadForm
        variant="laravel"
        classes={{
          section: shared.contact, inner: `${shared.container} ${shared.contactGrid}`,
          info: shared.contactInfo, title: shared.heading, benefits: shared.benefits,
          brand: shared.contactBrand, mascot: shared.contactMascot, mark: shared.contactMark,
          panel: shared.desktopForm, mobileForm: shared.mobileForm,
          mobileMascot: shared.mobileMascot, mobilePanel: shared.mobilePanel,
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
        packageOptions={packages.map((item) => item.title)}
      />
    </div>
  );
}
