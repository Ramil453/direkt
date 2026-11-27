import type { Metadata } from 'next';
import TildaIntro from '@/components/sections/tilda/TildaIntro';
import Principles from '@/components/sections/tilda/Principles';
import DevStages from '@/components/sections/tilda/DevStages';
import Pricing from '@/components/sections/tilda/Pricing';
import PackageComparison from '@/components/sections/tilda/PackageComparison';
import IdeaToProduct from '@/components/sections/tilda/IdeaToProduct';
import Competencies from '@/components/sections/tilda/Competencies';
import Reviews from '@/components/sections/tilda/Reviews';
import LeadForm from '@/components/sections/tilda/LeadForm';

export const metadata: Metadata = {
  title: 'Web — Tilda',
  description:
    'Поможем с запуском продуктов любой сложности: от быстрых проектов для старта до сложных систем с интеграциями и стратегией развития.',
};

export default function TildaPage() {
  return (
    <>
      <TildaIntro />
      <Principles />
      <DevStages />
      <Pricing />
      <PackageComparison />
      <IdeaToProduct />
      <Competencies />
      <Reviews />
      <LeadForm />
    </>
  );
}
