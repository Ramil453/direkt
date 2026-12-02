import type { Metadata } from 'next';
import ArtServicePage from '../ArtServicePage';
import { directions, intro, mobileWorks, packages, stages, works } from './content';

export const metadata: Metadata = {
  title: 'Art — Айдентика',
  description: 'Разработка айдентики, логотипа и фирменного стиля.',
};

export default function IdentityPage() {
  return <ArtServicePage intro={intro} directions={directions} works={works} mobileWorks={mobileWorks} stages={stages} packages={packages} />;
}
