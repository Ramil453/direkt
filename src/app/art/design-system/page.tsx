import type { Metadata } from 'next';
import ArtServicePage from '../ArtServicePage';
import { directions, intro, mobileWorks, packages, stages, works } from './content';

export const metadata: Metadata = {
  title: 'Art — Дизайн-система',
  description: 'Разработка дизайн-систем, UI-kit и библиотек компонентов.',
};

export default function DesignSystemPage() {
  return <ArtServicePage
    intro={intro}
    directions={directions}
    variant="design-system"
    activeDirection="Дизайн-система"
    stagesTitle="Этапы разработки дизайн-системы"
    works={works}
    mobileWorks={mobileWorks}
    stages={stages}
    packages={packages}
  />;
}
