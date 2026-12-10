import React from 'react';
import type { Metadata } from 'next';
import WorkShowcase from '../../components/Work/WorkShowcase';

export const metadata: Metadata = {
  title: 'Work | Matthew Hamilton',
  description:
    'Product design and full-stack engineering highlights across memoryKPR and MyLifeCatcher.',
};

export default function WorkPage() {
  return <WorkShowcase />;
}
