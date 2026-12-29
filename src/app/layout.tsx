import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Header, Footer } from '@/components/shell';
import { Providers } from '@/components/providers';
import { MotionSystem } from '@/components/motion-system';
import './globals.css';

const manrope = localFont({
  src: '../../public/fonts/Manrope-latin-variable.woff2',
  weight: '400 800',
  display: 'swap',
  variable: '--font-manrope',
  adjustFontFallback: 'Arial',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://prakalya.dev'),
  title: {
    default: 'Prakalya K R | Software Engineering, AI & Cybersecurity Portfolio',
    template: '%s — Prakalya K R',
  },
  description:
    'Prakalya K R — engineering intelligent, secure systems. Explore source-backed software, AI and cybersecurity projects in an interactive engineering exhibition.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Prakalya — The Digital Mind',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: '#f5f2e9' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='dark'||(!t&&matchMedia('(prefers-color-scheme:dark)').matches)?'dark':'light'}catch{}",
          }}
        />
      </head>
      <body id="top">
        <Providers>
          <MotionSystem />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
