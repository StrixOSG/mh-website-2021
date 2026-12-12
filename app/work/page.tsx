import React from 'react';
import type { Metadata } from 'next';
import WorkShowcase from '../../components/Work/WorkShowcase';

export const metadata: Metadata = {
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

export default function WorkPage() {
  return <WorkShowcase />;
}
