import type { Metadata } from 'next';
import ArtServicePage from '../ArtServicePage';
import { directions, intro, mobileWorks, packages, stages, works } from './content';

export const metadata: Metadata = {
  title: 'Art — Бренд-платформа',
  description: 'Разработка бренд-платформы, системы бренда и брендбука.',
};

export default function BrandPlatformPage() {
  return <ArtServicePage
    intro={intro}
    directions={directions}
    variant="brand-platform"
    activeDirection="Бренд-платформа"
    stagesTitle="Этапы разработки бренд-платформы"
    works={works}
    mobileWorks={mobileWorks}
    stages={stages}
    packages={packages}
  />;
}
