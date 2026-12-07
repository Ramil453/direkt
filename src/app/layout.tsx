import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { SITE } from '@/shared/config/site';
import Footer from '@/components/layout/Footer';
import './globals.scss';

const geologica = localFont({
  src: './fonts/Geologica-VF.ttf',
  weight: '100 900',
  variable: '--font-geologica',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={geologica.variable}>
      <body>
        {/* Header добавим после просмотра макета */}
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
