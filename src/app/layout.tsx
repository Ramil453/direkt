import type { Metadata } from 'next';
import { SITE } from '@/shared/config/site';
import Footer from '@/components/layout/Footer';
import './globals.scss';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        {/* Header добавим после просмотра макета */}
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
