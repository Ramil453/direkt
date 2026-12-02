import type { Metadata } from 'next';
import Competencies from '@/components/sections/Competencies';
import SystemPage from '../SystemPage';
import { competencies, directions, packages, principles, stages } from './content';

export const metadata: Metadata = {
  title: 'System — amoCRM',
  description: 'Подбор и внедрение CRM, XRM и BPM-систем для бизнеса.',
};

export default function AmoCrmPage() {
  return (
    <SystemPage
      directions={directions}
      active="CRM"
      principles={principles}
      stages={stages}
      packages={packages.map((item) => ({ ...item, action: { label: 'Подробнее', href: '#contacts' } }))}
      competencies={competencies}
      competencyLogo={{ src: '/images/clients/amocrm.svg', alt: 'amoCRM' }}
      mobileCompetencies={<Competencies />}
    />
  );
}
