'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Maximize2 } from 'lucide-react';

interface PhoneItem {
  id: 'mlc' | 'mkpr';
  imageId: string;
  project: string;
  label: string;
  src: string;
  width: number;
  height: number;
}

const PHONES: PhoneItem[] = [
  {
    id: 'mlc',
    imageId: 'mlc-dashboard',
    project: 'MyLifeCatcher',
    label: 'Mobile App',
    src: '/work/01-dashboard.webp',
    width: 1320,
    height: 2868,
  },
  {
    id: 'mkpr',
    imageId: 'mkpr-guest-mobile',
    project: 'memoryKPR',
    label: 'Story Album',
    src: '/work/memoryKPR-Story-Album-Wedding-Guest-View-Mobile.webp',
    width: 1320,
    height: 2868,
  },
];

export default function HeroPreviewDeck({
  onInspect,
}: {
  onInspect: (imageId: string) => void;
}) {
  const [frontId, setFrontId] = useState<'mlc' | 'mkpr'>('mlc');

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center py-2"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-6 bottom-10 rounded-full opacity-60 dark:opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 42% 45%, rgba(255, 225, 225, 0.55), transparent 55%), radial-gradient(circle at 68% 58%, rgba(16, 185, 129, 0.22), transparent 58%)',
        }}
      />

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1000,
        }}
        className="relative h-[410px] sm:h-[455px] w-[320px] sm:w-[370px] select-none"
      >
        {PHONES.map((phone) => {
          const isFront = phone.id === frontId;

          return (
            <motion.div
              key={phone.id}
              initial={false}
              animate={{
                x: isFront ? -46 : 56,
                y: isFront ? 0 : 26,
                scale: isFront ? 1 : 0.91,
                rotate: isFront ? -2 : 4.5,
                opacity: isFront ? 1 : 0.88,
                zIndex: isFront ? 20 : 10,
              }}
              whileHover={isFront ? { y: -5 } : { y: 16, x: 64, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 290, damping: 27 }}
              onClick={() => {
                if (isFront) {
                  setFrontId(phone.id === 'mlc' ? 'mkpr' : 'mlc');
                } else {
                  setFrontId(phone.id);
                }
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFrontId(
                    phone.id === frontId
                      ? phone.id === 'mlc'
                        ? 'mkpr'
                        : 'mlc'
                      : phone.id
                  );
                }
              }}
              aria-label={
                isFront
                  ? `${phone.project} ${phone.label}. Click to swap with the other screen.`
                  : `Bring ${phone.project} ${phone.label} to the front.`
              }
              className="group absolute top-0 left-1/2 -ml-[90px] sm:-ml-[99px] w-[180px] sm:w-[198px] cursor-pointer focus-visible:outline-none"
            >
              <div className="relative overflow-hidden rounded-[2.35rem] bg-neutral-900 dark:bg-neutral-800 p-[6px] shadow-[0_24px_50px_-14px_rgba(0,0,0,0.32)] ring-1 ring-black/15 dark:ring-white/15">
                <div className="relative overflow-hidden rounded-[1.95rem] bg-neutral-950">
                  <Image
                    src={phone.src}
                    alt={`${phone.project} ${phone.label}`}
                    width={phone.width}
                    height={phone.height}
                    priority
                    sizes="220px"
                    className="w-full h-auto block"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[1.95rem] ring-1 ring-inset ring-white/20"
                  />

                  {isFront && (
                    <button
                      type="button"
                      aria-label={`View ${phone.project} full size`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspect(phone.imageId);
                      }}
                      className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-950/75 text-white opacity-0 backdrop-blur-md transition-opacity duration-150 group-hover:opacity-100 hover:bg-neutral-950 focus-visible:opacity-100"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-2 inline-flex items-center gap-1 rounded-full border border-neutral-200/90 dark:border-neutral-800 bg-white/90 dark:bg-neutral-900/90 p-1 shadow-sm backdrop-blur-sm">
        {PHONES.map((phone) => {
          const active = phone.id === frontId;
          return (
            <button
              key={phone.id}
              type="button"
              onClick={() => setFrontId(phone.id)}
              className={`relative rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                active
                  ? 'text-neutral-950 dark:text-white'
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="hero-phone-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-neutral-100 dark:bg-neutral-800"
                />
              )}
              <span className="relative z-10">{phone.project}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
