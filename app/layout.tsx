import type { Metadata } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import './work-globals.css';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://matthewhamilton.ca'),
  title: 'Matthew Hamilton | Full-Stack Developer & UI/UX Designer',
  description:
    '6+ years building and shipping web and mobile products end-to-end, including memoryKPR (10,000+ users) and MyLifeCatcher.',
  openGraph: {
    title: 'Matthew Hamilton | Full-Stack Developer & UI/UX Designer',
    description:
      'Full-stack software and UI/UX work across web, iOS, and Android. Case studies for memoryKPR and MyLifeCatcher.',
    url: 'https://work.matthewhamilton.ca',
    siteName: 'Matthew Hamilton',
    images: [
      {
        url: 'https://matthewhamilton.ca/og-work.png',
        width: 1200,
        height: 630,
        alt: 'Matthew Hamilton, Full-Stack Developer and UI/UX Designer Portfolio',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Matthew Hamilton | Full-Stack Developer & UI/UX Designer',
    description:
      'Full-stack software and UI/UX work across web, iOS, and Android.',
    images: ['https://matthewhamilton.ca/og-work.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="font-work bg-[#FAFAFA] text-neutral-900 dark:bg-[#0A0A0B] dark:text-neutral-100 antialiased">
        {children}
      </body>
    </html>
  );
}
