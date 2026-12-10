'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import type { ShowcaseImage } from './work-data';

const FRAME_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FrameProps {
  image: ShowcaseImage;
  onInspect: (id: string) => void;
  priority?: boolean;
  className?: string;
  compactCaption?: boolean;
}

export function DesktopFrame({
  image,
  onInspect,
  priority = false,
  className = '',
  compactCaption = false,
}: FrameProps) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.58, ease: FRAME_EASE }}
      className={`group flex flex-col ${className}`}
    >
      <button
        type="button"
        onClick={() => onInspect(image.id)}
        aria-label={`Inspect ${image.title} full screen`}
        className="relative w-full overflow-hidden rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm transition-all duration-200 hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-neutral-100 text-left"
      >
        <div className="flex items-center justify-between border-b border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/90 dark:bg-neutral-900 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
          </div>
          {image.browserUrl && (
            <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500 truncate max-w-[220px] sm:max-w-xs">
              {image.browserUrl}
            </span>
          )}
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-200 transition-colors">
            <Maximize2 className="h-3 w-3" />
            <span className="hidden sm:inline">Expand</span>
          </span>
        </div>

        <div className="relative bg-neutral-100 dark:bg-neutral-950 overflow-hidden">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1100px"
            className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.01]"
          />
        </div>
      </button>

      <figcaption className={`mt-3 ${compactCaption ? 'px-0.5' : 'px-1'}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
            {image.title}
          </span>
          <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
            {image.role}
          </span>
        </div>
        <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400">
          {image.caption}
        </p>
      </figcaption>
    </motion.figure>
  );
}

export function MobileFrame({
  image,
  onInspect,
  priority = false,
  className = '',
}: FrameProps) {
  return (
    <figure className={`group flex flex-col items-center ${className}`}>
      <button
        type="button"
        onClick={() => onInspect(image.id)}
        aria-label={`Inspect ${image.title} full screen`}
        className="relative w-full max-w-[280px] overflow-hidden rounded-[2.25rem] border-[6px] border-neutral-900 dark:border-neutral-800 bg-neutral-900 shadow-lg ring-1 ring-black/10 dark:ring-white/10 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-neutral-100"
      >
        <div className="relative overflow-hidden rounded-[1.85rem] bg-white dark:bg-neutral-950">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            priority={priority}
            sizes="(max-width: 768px) 80vw, 280px"
            className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
          <div className="pointer-events-none absolute top-3 right-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900/70 text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" />
          </div>
        </div>
      </button>

      <figcaption className="mt-3.5 w-full max-w-[300px] text-left">
        <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          {image.role}
        </div>
        <div className="mt-0.5 text-sm font-medium text-neutral-900 dark:text-neutral-100">
          {image.title}
        </div>
        <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
          {image.caption}
        </p>
      </figcaption>
    </figure>
  );
}

export function CanvasFrame({
  image,
  onInspect,
  className = '',
}: FrameProps) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.58, ease: FRAME_EASE }}
      className={`group flex flex-col ${className}`}
    >
      <button
        type="button"
        onClick={() => onInspect(image.id)}
        aria-label={`Inspect ${image.title} full screen`}
        className="relative w-full overflow-hidden rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-[#F0ECE6] dark:bg-neutral-900 shadow-sm transition-all duration-200 hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-neutral-100 text-left"
      >
        <div className="relative overflow-hidden">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 768px) 100vw, 1100px"
            className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.01]"
          />
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-neutral-950/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
            <Maximize2 className="h-3 w-3" />
            View full size
          </span>
        </div>
      </button>

      <figcaption className="mt-3 px-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
            {image.title}
          </span>
          <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
            {image.role}
          </span>
        </div>
        <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400">
          {image.caption}
        </p>
      </figcaption>
    </motion.figure>
  );
}
