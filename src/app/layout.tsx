import type { Metadata } from 'next';
import { Inter, Kaushan_Script, Montserrat } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', weight: ['400', '500', '600', '700', '800'] });
const script = Kaushan_Script({ subsets: ['latin'], variable: '--font-script', weight: '400' });

export const metadata: Metadata = {
  title: { default: 'TaskD', template: '%s | TaskD' },
  description: 'Déléguez vos tâches à des collaborateurs qualifiés et restez productif.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${montserrat.variable} ${script.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
