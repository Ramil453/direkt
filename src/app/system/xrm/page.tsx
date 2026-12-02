import type { Metadata } from 'next';
import Competencies from '@/components/sections/Competencies';
import SystemPage from '../SystemPage';
import styles from '../system.module.scss';
import { competencies, directions, mobileCompetencies, packages, principles, stages } from './content';

export const metadata: Metadata = {
  title: 'System — XRM',
  description: 'Подбор и внедрение XRM-систем для управления компанией.',
};

export default function XrmPage() {
  return (
    <SystemPage
      directions={directions}
      active="XRM"
      principles={principles}
      stages={stages}
      packages={packages.map((item) => ({ ...item, action: { label: 'Подробнее', href: '#contacts' } }))}
      competencySection={(
        <>
          <div className={styles.desktopCompetencies}><Competencies items={competencies} /></div>
          <div className={styles.mobileCompetencies}>
            <Competencies items={mobileCompetencies} mobileIndexes={[0, 1, 2, 3]} titleId="mobile-competencies-title" />
          </div>
        </>
      )}
    />
  );
}
