'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function PeekingOwlLink({ href }: { href: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative inline-flex items-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 12, rotate: -6, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="pointer-events-none absolute -top-16 right-0 flex items-end gap-1.5 z-30"
          >
            <span className="mb-2 whitespace-nowrap rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-2.5 py-1 font-mono text-[10px] text-neutral-600 dark:text-neutral-300 shadow-md">
              psst: find the trapdoor
            </span>
            <img
              src="/owls/owl-head-tilt-left.svg"
              alt=""
              className="h-12 w-12 drop-shadow-sm"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={href}
        className="inline-flex items-center gap-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-1 font-medium text-neutral-800 dark:text-neutral-200 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
      >
        <span>Original parallax site</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}
