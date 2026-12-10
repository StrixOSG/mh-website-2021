'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ShowcaseImage } from './work-data';

interface LightboxProps {
  images: ShowcaseImage[];
  activeId: string | null;
  onClose: () => void;
  onSelect: (id: string) => void;
}

export default function Lightbox({
  images,
  activeId,
  onClose,
  onSelect,
}: LightboxProps) {
  const activeIndex = activeId ? images.findIndex((img) => img.id === activeId) : -1;
  const activeImage = activeIndex >= 0 ? images[activeIndex] : null;

  useEffect(() => {
    if (!activeImage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const next = images[(activeIndex + 1) % images.length];
        onSelect(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prev = images[(activeIndex - 1 + images.length) % images.length];
        onSelect(prev.id);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImage, activeIndex, images, onClose, onSelect]);

  if (!activeImage) return null;

  const goPrev = () => {
    const prev = images[(activeIndex - 1 + images.length) % images.length];
    onSelect(prev.id);
  };

  const goNext = () => {
    const next = images[(activeIndex + 1) % images.length];
    onSelect(next.id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeImage.title}
      className="fixed inset-0 z-50 flex flex-col bg-neutral-950/92 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
            {activeImage.project}
          </span>
          <span className="text-neutral-600">/</span>
          <span className="truncate text-sm font-medium text-neutral-100">
            {activeImage.title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-block font-mono text-xs text-neutral-400 mr-2">
            {activeIndex + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous screenshot"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/5 text-neutral-200 transition-colors hover:bg-white/15"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next screenshot"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/5 text-neutral-200 transition-colors hover:bg-white/15"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/5 text-neutral-200 transition-colors hover:bg-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center p-4 sm:p-8 overflow-hidden"
        onClick={onClose}
      >
        <div
          className="relative flex items-center justify-center max-h-full max-w-6xl"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            width={activeImage.width}
            height={activeImage.height}
            quality={95}
            priority
            className="max-h-[76vh] w-auto max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/10"
          />
        </div>
      </div>

      <div
        className="border-t border-white/10 bg-neutral-950/80 px-4 py-3.5 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            {activeImage.caption}
          </p>
          <span className="shrink-0 font-mono text-[11px] text-neutral-500 sm:ml-6">
            ESC to close · ← → to navigate
          </span>
        </div>
      </div>
    </div>
  );
}
