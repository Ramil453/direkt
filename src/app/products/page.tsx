import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import { services, soft, solutions, type Feature, type Product } from './content';
import Expandable from './Expandable';
import mtt from './assets/mtt.png';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Продукты',
  description: 'Продукты, решения и сервисы для бизнеса от Direkt.',
};

function MoreLink({ product }: { product: Product }) {
  const contents = (
    <>
      Подробнее <span aria-hidden="true">❯❯</span>
    </>
  );
  return product.href.startsWith('/') ? (
    <Link
      className={styles.moreLink}
      href={product.href}
      prefetch={false}
      aria-label={`Подробнее: ${product.title}`}
    >
      {contents}
    </Link>
  ) : (
    <a className={styles.moreLink} href={product.href} aria-label={`Подробнее: ${product.title}`}>
      {contents}
    </a>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className={styles.tags}>
      {tags.slice(0, 2).map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
      {tags.length > 2 && (
        <Expandable>
          <div className={styles.extraTags}>
            {tags.slice(2).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </Expandable>
      )}
    </div>
  );
}

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <article className={styles.feature}>
      <h4>{feature.title}</h4>
      <p>{feature.description}</p>
    </article>
  );
}

function Features({
  features,
  alwaysVisible = false,
}: {
  features: Feature[];
  alwaysVisible?: boolean;
}) {
  return (
    <div className={`${styles.features} ${features.length === 4 ? styles.fourFeatures : ''}`}>
      {features.slice(0, alwaysVisible ? features.length : 2).map((feature) => (
        <FeatureCard key={feature.title} feature={feature} />
      ))}
      {!alwaysVisible && features.length > 2 && (
        <Expandable>
          <div className={styles.extraFeatures}>
            {features.slice(2).map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
        </Expandable>
      )}
    </div>
  );
}

function ProductSection({
  product,
  index,
  group,
}: {
  product: Product;
  index: number;
  group: string;
}) {
  const tagsBeforeText = group === 'services' && index > 0;
  return (
    <article className={styles.product}>
      <div className={styles.productHeading}>
        <h3>{product.title}</h3>
        <div className={styles.headingLine} />
        <div className={styles.desktopLink}>
          <MoreLink product={product} />
        </div>
      </div>
      {tagsBeforeText && product.tags && <Tags tags={product.tags} />}
      <div className={styles.description}>
        {product.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {!tagsBeforeText && product.tags && <Tags tags={product.tags} />}
      {product.logos && (
        <div className={styles.logos}>
          <Image src={mtt} alt="МТТ" />
          {product.logos.map((logo) => (
            <Image key={logo.alt} src={logo.src} alt={logo.alt} width={150} height={42} />
          ))}
        </div>
      )}
      {product.features && (
        <Features features={product.features} alwaysVisible={group === 'soft'} />
      )}
      {product.steps && (
        <div className={styles.steps}>
          <div className={styles.stepReserve} aria-hidden="true">
            {product.steps.map((step, stepIndex) => (
              <StepMeasure key={step.title} step={step} index={stepIndex} expanded />
            ))}
          </div>
          <div className={styles.stepLayer}>
            {product.steps.map((step, stepIndex) => (
              <div className={styles.stepSlot} key={step.title}>
                <StepMeasure step={step} index={stepIndex} />
                <Step step={step} index={stepIndex} />
              </div>
            ))}
          </div>
        </div>
      )}
      <div className={styles.mobileLink}>
        <MoreLink product={product} />
      </div>
    </article>
  );
}

function StepMeasure({ step, index, expanded = false }: { step: Feature; index: number; expanded?: boolean }) {
  return (
    <div className={`${styles.step} ${styles.stepMeasure}`} aria-hidden="true">
      <span>{String(index + 1).padStart(2, '0')}</span>
      <h4>{step.title}</h4>
      {expanded && <p>{step.description}</p>}
    </div>
  );
}

function Step({ step, index }: { step: Feature; index: number }) {
  return (
    <div className={styles.step} role="group" aria-label={step.title} tabIndex={0}>
      <span>{String(index + 1).padStart(2, '0')}</span>
      <h4>{step.title}</h4>
      <div className={styles.stepDescription}>
        <div><p>{step.description}</p></div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className={styles.page} id="directions">
      <div className={styles.header}>
        <SiteHeader />
        <h1>Продукты</h1>
      </div>
      <div className={styles.container}>
        <section aria-labelledby="soft-title">
          <h2 id="soft-title">
            <span className={styles.desktopTitle}>Soft</span>
            <span className={styles.mobileTitle}>Продукты</span>
          </h2>
          {soft.map((product, index) => (
            <ProductSection key={product.title} product={product} index={index} group="soft" />
          ))}
        </section>
        <section aria-labelledby="solutions-title">
          <h2 id="solutions-title">Решения</h2>
          {solutions.map((product, index) => (
            <ProductSection key={product.title} product={product} index={index} group="solutions" />
          ))}
        </section>
        <section aria-labelledby="services-title">
          <h2 id="services-title">Сервисы</h2>
          {services.map((product, index) => (
            <ProductSection key={product.title} product={product} index={index} group="services" />
          ))}
        </section>
      </div>
      <div id="contacts" />
    </div>
  );
}
