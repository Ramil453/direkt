import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import LeadForm from '@/components/sections/LeadForm';
import Pricing from '@/components/sections/Pricing';
import Reviews from '@/components/sections/Reviews';
import { benefits, reviews } from '@/features/bitrix/content';
import { ArtServiceStages, ArtServiceWorks, type Stage, type Work } from './ArtServiceInteractive';
import form from '../web/page.module.scss';
import styles from './art-service.module.scss';

type Props = {
  intro: {
    title: string;
    lead: string;
    description: string;
    valueTitle: string;
    valueText: string;
    pricingTitle: string;
    pricingLead: string;
  };
  directions: { title: string; description: string; href: string }[];
  works: Work[];
  mobileWorks: Work[];
  stages: Stage[];
  activeDirection?: string;
  stagesTitle?: string;
  variant?: 'brand-platform' | 'design-system';
  packages: { id: string; title: string; description: string; features: string[]; price: string }[];
};

export default function ArtServicePage({
  intro,
  directions,
  works,
  mobileWorks,
  stages,
  packages,
  activeDirection = directions[0]?.title,
  stagesTitle,
  variant,
}: Props) {
  return (
    <div className={styles.page} data-service={variant}>
      <div className={styles.top} id="directions">
        <div className={styles.header}>
          <SiteHeader />
        </div>
        <nav className={styles.navigation} aria-label="Направления">
          <p>Направления</p>
          <div>
            <Link href="/web">Web</Link>
            <Link href="/art" aria-current="page">
              Art
            </Link>
            <Link href="/system">System</Link>
          </div>
          <div className={styles.subnav}>
            {directions.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                aria-current={item.title === activeDirection ? 'page' : undefined}
              >
                {item.title}
              </Link>
            ))}
          </div>
        </nav>
      </div>
      <section className={styles.intro}>
        <div className={styles.container}>
          <div className={styles.rule} />
          <h1>{intro.title}</h1>
          <div className={styles.introText}>
            <p>{intro.lead}</p>
            <p>{intro.description}</p>
          </div>
          <div className={styles.directionGrid}>
            {directions.map((item) => (
              <article
                key={item.title}
                className={item.title === activeDirection ? styles.currentDirection : undefined}
              >
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ArtServiceWorks works={works} mobileWorks={mobileWorks} />
      <ArtServiceStages stages={stages} title={stagesTitle} />
      <section className={`${styles.container} ${styles.value}`}>
        <h2>{intro.valueTitle}</h2>
        <div>
          <p>{intro.valueText}</p>
          <div className={styles.valueAction}>
            <Image src="/images/inka.svg" width={471} height={455} alt="" />
            <a href="#contacts">Заполнить бриф</a>
          </div>
        </div>
      </section>
      <div id="products">
        <Pricing
          title={intro.pricingTitle}
          lead={intro.pricingLead}
          packs={packages.map((item) => ({
            ...item,
            action: { label: 'Подробнее', href: '#contacts' },
          }))}
          classes={{
            section: styles.pricing,
            inner: styles.container,
            title: styles.sectionTitle,
            lead: styles.pricingLead,
            grid: styles.packages,
            card: styles.package,
            cardTitle: styles.packageTitle,
            mobileDescription: styles.packageDescription,
            features: styles.features,
            footer: styles.packageFooter,
            price: styles.price,
            action: styles.packageAction,
          }}
        />
        <div className={styles.container}>
          <details className={styles.comparison}>
            <summary className={styles.compare}>
              Сравнить пакеты <span aria-hidden="true">›››</span>
            </summary>
            <div className={styles.comparisonGrid}>
              {packages.map((item) => (
                <div key={item.id}>
                  <h3>{item.title}</h3>
                  <p>{item.price}</p>
                  <ul>
                    {item.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
      <Reviews
        reviews={reviews.map((item, index) => ({ ...item, mobileMore: index === 2 }))}
        semanticAuthor
        classes={{
          section: styles.reviewsSection,
          inner: styles.container,
          title: styles.sectionTitle,
          grid: styles.reviews,
          card: styles.review,
          featured: styles.featuredReview,
          desktopOnly: styles.extraReview,
          tag: styles.reviewTag,
          quote: styles.quote,
          text: styles.reviewText,
          author: styles.author,
          avatar: styles.avatar,
          logo: styles.reviewLogo,
          more: styles.moreReviews,
          moreButton: styles.moreReviewsButton,
          moreOpen: styles.openLabel,
          moreClose: styles.closeLabel,
          moreList: styles.moreList,
        }}
      />
      <LeadForm
        variant="laravel"
        classes={{
          section: form.contact,
          inner: `${form.container} ${form.contactGrid}`,
          info: form.contactInfo,
          title: form.contactTitle,
          benefits: form.benefits,
          brand: form.contactBrand,
          mascot: form.contactMascot,
          mark: form.contactMark,
          panel: form.desktopForm,
          mobileForm: form.mobileForm,
          mobileMascot: form.mobileMascot,
          mobilePanel: form.mobilePanel,
        }}
        title="Расскажите о вашем проекте"
        lead="Заполните форму — свяжемся в течение одного рабочего дня и предложим решение под ваши задачи."
        benefits={benefits}
        mobileTitle="Старт проекта"
        mobileLead="Любим интересные, сложные проекты и собачек!"
        packageOptions={packages.map((item) => item.title)}
      />
    </div>
  );
}
