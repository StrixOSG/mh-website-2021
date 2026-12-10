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
  title: 'Matthew Hamilton | Design Engineer & Full-Stack Developer',
  description:
    'Product design, frontend engineering, and full-stack work across memoryKPR and MyLifeCatcher.',
  openGraph: {
    title: 'Matthew Hamilton | Work',
    description:
      'Product design and engineering portfolio featuring memoryKPR and MyLifeCatcher.',
    type: 'website',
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
