import type { Metadata } from 'next';
import Competencies from '@/components/sections/Competencies';
import SystemPage from '../SystemPage';
import { competencies, directions, mobileCompetencies, packages, principles, stages } from './content';

export const metadata: Metadata = {
  title: 'System — BPM',
  description: 'Подбор и внедрение BPM-систем для управления бизнес-процессами.',
};

export default function BpmPage() {
  return (
    <SystemPage
      directions={directions}
      active="BPM"
      mobileLabel="BPM"
      principles={principles}
      stages={stages}
      packages={packages.map((item) => ({ ...item, action: { label: 'Подробнее', href: '#contacts' } }))}
      competencies={competencies}
      competencyLogo={{ src: '/images/clients/pyrus.svg', alt: 'Pyrus' }}
      mobileCompetencies={<Competencies items={mobileCompetencies} mobileIndexes={[0, 1, 2, 3]} />}
    />
  );
}
