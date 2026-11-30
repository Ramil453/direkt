import type { Metadata } from 'next';
import Intro from '@/components/sections/bitrix/Intro';
import WhyBitrix from '@/components/sections/bitrix/WhyBitrix';
import Overview from '@/components/sections/bitrix/Overview';
import Stages from '@/components/sections/bitrix/Stages';
import Pricing from '@/components/sections/bitrix/Pricing';
import CompareBar from '@/components/sections/bitrix/CompareBar';
import Competencies from '@/components/sections/bitrix/Competencies';
import Reviews from '@/components/sections/bitrix/Reviews';
import LeadForm from '@/components/sections/bitrix/LeadForm';
import { intro } from '@/features/bitrix/content';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Web — 1С-Битрикс',
  description: intro.lead,
};

export default function BitrixPage() {
  return (
    <>
      <Intro />
      <WhyBitrix />
      <Overview />
      <Stages />
      <Pricing />
      <CompareBar />
      <div className={styles.proof}>
        <Competencies />
        <Reviews />
      </div>
      <LeadForm />
    </>
  );
}
