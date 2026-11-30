import Image from 'next/image';
import { benefits, lead, packs } from '@/features/bitrix/content';
import type { Benefit } from '@/features/bitrix/types';
import LeadFormFields from './LeadFormFields';
import styles from './LeadForm.module.scss';

function BenefitIcon({ icon }: { icon: Benefit['icon'] }) {
  return (
    <span className={styles.icon} aria-hidden="true">
      <svg
        viewBox="0 0 16 16"
        width="14"
        height="14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        {icon === 'check' && (
          <>
            <circle cx="8" cy="8" r="5.5" />
            <path d="m5.6 8.2 1.7 1.7 3.2-3.4" />
          </>
        )}
        {icon === 'bag' && (
          <>
            <rect x="3.5" y="6" width="9" height="7" rx="1.5" />
            <path d="M6 6V5a2 2 0 0 1 4 0v1" />
          </>
        )}
        {icon === 'star' && (
          <path d="m8 2.5 1.6 3.3 3.6.5-2.6 2.5.6 3.6L8 10.7l-3.2 1.7.6-3.6L2.8 6.3l3.6-.5L8 2.5Z" />
        )}
      </svg>
    </span>
  );
}

export default function LeadForm() {
  return (
    <section className={styles.section} id="request" aria-labelledby="lead-title">
      <div className={styles.inner}>
        <div className={styles.info}>
          <h2 className={styles.title} id="lead-title">
            {lead.title}
          </h2>
          <p className={styles.lead}>{lead.text}</p>
          <ul className={styles.benefits}>
            {benefits.map((benefit) => (
              <li key={benefit.title} className={styles.benefit}>
                <BenefitIcon icon={benefit.icon} />
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className={styles.brand}>
            <Image
              className={styles.mascot}
              src="/images/inka.svg"
              alt="Собачка Инка"
              width={471}
              height={455}
              sizes="72px"
            />
            <Image
              className={styles.mark}
              src="/images/bitrix/lead-mark.png"
              alt="Direkt × U"
              width={320}
              height={160}
              sizes="110px"
            />
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.mobileHead}>
            <h2>Старт проекта</h2>
            <p>Любим интересные, сложные проекты и собачек!</p>
          </div>
          <LeadFormFields packageOptions={packs.map((pack) => pack.title)} />
        </div>
      </div>
    </section>
  );
}
