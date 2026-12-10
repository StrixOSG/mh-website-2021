'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import ConfettiCannon from './ConfettiCannon';

interface Spark {
  id: number;
  x: number;
  y: number;
  rotate: number;
  scale: number;
  color: string;
  shape: 'dot' | 'pill' | 'diamond';
}

const SPARK_COLORS = [
  '#10B981',
  '#34D399',
  '#14B8A6',
  '#059669',
  '#6EE7B7',
];

const INTRO_NOTES = [
  'thanks for clicking!',
  'details make software feel alive',
  'try swapping the phones on the right',
  'psst: hover the owl in the footer',
];

function getNoteForCount(count: number): string {
  if (count >= 100 && count % 100 === 0) {
    return count === 100
      ? '100 clicks! celebration unlocked!'
      : `${count} clicks! unstoppable!`;
  }
  if (count >= 90 && count < 100) {
    return `${100 - count} to go... don't stop now!`;
  }
  if (count >= 75 && count < 90) {
    return '75+! almost at 100...';
  }
  if (count >= 50 && count < 75) {
    return 'halfway there! keep going';
  }
  if (count >= 25 && count < 50) {
    return 'going for 100 clicks?';
  }
  if (count >= 10 && count < 25) {
    return '10+ clicks, ok I see you';
  }
  return INTRO_NOTES[(Math.max(1, count) - 1) % INTRO_NOTES.length];
}

export default function FunHeadlineWord({ children }: { children: React.ReactNode }) {
  const [sparks, setSparks] = useState<Spark[]>([]);
  const [clickCount, setClickCount] = useState(0);
  const [noteVisible, setNoteVisible] = useState(false);
  const [celebrationBurst, setCelebrationBurst] = useState(0);
  const [bannerOpen, setBannerOpen] = useState(false);

  const hideTimerRef = useRef<number | null>(null);
  const bannerTimerRef = useRef<number | null>(null);
  const sparkTimersRef = useRef<number[]>([]);
  const nextSparkIdRef = useRef(0);

  useEffect(() => {
    const timers = sparkTimersRef.current;
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
      if (bannerTimerRef.current !== null) {
        window.clearTimeout(bannerTimerRef.current);
      }
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleConfettiDone = useCallback(() => {}, []);

  const triggerBurst = () => {
    const nextCount = clickCount + 1;
    const isMilestone = nextCount >= 100 && nextCount % 100 === 0;
    const isHype = nextCount >= 90 && nextCount < 100;
    const sparkTotal = isMilestone ? 18 : isHype ? 13 : 10;

    const shapes: Spark['shape'][] = ['dot', 'pill', 'diamond'];
    const batchIds = new Set<number>();
    const nextSparks: Spark[] = Array.from({ length: sparkTotal }, (_, i) => {
      nextSparkIdRef.current += 1;
      const id = nextSparkIdRef.current;
      batchIds.add(id);
      const angle = (Math.PI * 2 * i) / sparkTotal + (Math.random() - 0.5) * 0.4;
      const dist = (isHype ? 48 : 36) + Math.random() * (isHype ? 72 : 58);
      return {
        id,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 12,
        rotate: Math.random() * 200 - 100,
        scale: (isHype ? 0.9 : 0.75) + Math.random() * 0.55,
        color: SPARK_COLORS[i % SPARK_COLORS.length],
        shape: shapes[i % shapes.length],
      };
    });

    setSparks((prev) => [...prev.slice(-24), ...nextSparks]);
    setClickCount(nextCount);
    setNoteVisible(true);

    if (isMilestone) {
      setCelebrationBurst((b) => b + 1);
      setBannerOpen(true);
      if (bannerTimerRef.current !== null) {
        window.clearTimeout(bannerTimerRef.current);
      }
      bannerTimerRef.current = window.setTimeout(() => {
        setBannerOpen(false);
        bannerTimerRef.current = null;
      }, 7000);
    }

    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setNoteVisible(false);
      hideTimerRef.current = null;
    }, 2800);

    const sparkCleanup = window.setTimeout(() => {
      setSparks((current) => current.filter((s) => !batchIds.has(s.id)));
    }, 800);
    sparkTimersRef.current.push(sparkCleanup);
  };

  const currentNote = getNoteForCount(clickCount);

  return (
    <span className="relative inline-block">
      <motion.button
        type="button"
        onClick={triggerBurst}
        whileTap={{ scale: 0.985 }}
        className="group relative inline-block cursor-pointer font-editorial italic font-normal text-neutral-900 dark:text-neutral-100 transition-colors hover:text-emerald-700 dark:hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-sm"
        title="Click for a little surprise"
      >
        <span className="relative z-10">{children}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 260 12"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-1 left-0 right-0 h-2.5 w-full overflow-visible text-emerald-500/80 dark:text-emerald-400/80 transition-colors duration-200 group-hover:text-emerald-500 dark:group-hover:text-emerald-300"
        >
          <path
            d="M2 8.5C68 3 192 2.5 258 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            className="transition-all duration-200 group-hover:stroke-[4.2]"
          />
        </svg>
      </motion.button>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-20"
      >
        <AnimatePresence>
          {sparks.map((spark) => (
            <motion.span
              key={spark.id}
              initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
              animate={{
                x: spark.x,
                y: spark.y,
                scale: spark.scale,
                opacity: 0,
                rotate: spark.rotate,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="absolute block"
              style={{
                backgroundColor: spark.color,
                width: spark.shape === 'pill' ? 10 : 7,
                height: spark.shape === 'pill' ? 4 : 7,
                borderRadius:
                  spark.shape === 'dot'
                    ? '9999px'
                    : spark.shape === 'pill'
                      ? '9999px'
                      : '2px',
              }}
            />
          ))}
        </AnimatePresence>
      </span>

      <AnimatePresence>
        {noteVisible && clickCount > 0 && (
          <motion.span
            initial={{ opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-200 dark:border-emerald-800/80 bg-white dark:bg-neutral-900 px-3 py-1 font-mono text-[11px] font-normal not-italic tracking-normal text-neutral-700 dark:text-neutral-200 shadow-md z-30"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>{currentNote}</span>
            {clickCount > 1 && (
              <span className="rounded bg-emerald-50 dark:bg-emerald-950 px-1 py-0.2 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                x{clickCount}
              </span>
            )}
          </motion.span>
        )}
      </AnimatePresence>

      {(celebrationBurst > 0 || bannerOpen) &&
        typeof document !== 'undefined' &&
        createPortal(
          <>
            <ConfettiCannon burstKey={celebrationBurst} onDone={handleConfettiDone} />

            <AnimatePresence>
              {bannerOpen && (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 40, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 24, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                  className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100vw-2rem)] max-w-md overflow-hidden rounded-2xl border border-emerald-500/40 bg-neutral-950 text-white shadow-[0_24px_60px_-12px_rgba(0,0,0,0.55)] ring-1 ring-white/10 font-work"
                >
                  <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500" />
                  <div className="flex items-center gap-4 p-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                      <motion.img
                        src="/owls/owl-jump.svg"
                        alt="Celebrating owl"
                        initial={{ y: 0, rotate: -6 }}
                        animate={{ y: [0, -8, 0], rotate: [-6, 6, -6] }}
                        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                        className="h-12 w-12"
                      />
                    </div>
                    <div className="min-w-0 flex-1 text-left">
                      <span className="inline-flex items-center rounded-full bg-emerald-400 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-950">
                        {clickCount} Clicks Unlocked
                      </span>
                      <p className="mt-1.5 text-sm font-semibold text-white leading-snug">
                        You actually went for {clickCount}!
                      </p>
                      <p className="mt-0.5 text-xs text-neutral-300 leading-relaxed">
                        That kind of curiosity is pretty much how I build software. Take a bow.
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label="Dismiss celebration"
                      onClick={() => setBannerOpen(false)}
                      className="self-start inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>,
          document.body
        )}
    </span>
  );
}
