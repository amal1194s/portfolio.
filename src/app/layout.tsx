import type { Metadata } from 'next';
import { Anton, Instrument_Serif, Inter, JetBrains_Mono } from 'next/font/google';
import { MotionConfig } from 'motion/react';
import './globals.css';
import { siteMeta } from '@/lib/data';
import { Preloader } from '@/components/Preloader';
import { Cursor } from '@/components/Cursor';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CinemaHUD } from '@/components/CinemaHUD';

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-anton',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['italic'],
  display: 'swap',
  variable: '--font-instrument-serif',
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMeta.siteUrl),
  title: siteMeta.title,
  description: siteMeta.description,
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteMeta.title,
    description: siteMeta.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg text-text antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <MotionConfig reducedMotion="user">
          <div className="film-grain" aria-hidden="true" />
          <Cursor />
          <CinemaHUD />
          <Preloader />
          <Navbar />

          <main id="main-content">{children}</main>

          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
