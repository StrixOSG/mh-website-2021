'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Minus, Plus } from 'lucide-react';
import { MLC_COLOR_FAMILIES } from './work-data';

interface RecipeIngredient {
  id: string;
  baseQty: number;
  unit: string;
  name: string;
}

const SAMPLE_INGREDIENTS: RecipeIngredient[] = [
  { id: 'chicken', baseQty: 1.5, unit: 'lb', name: 'chicken breast' },
  { id: 'chili', baseQty: 2, unit: 'tsp', name: 'chili powder' },
  { id: 'corn', baseQty: 2, unit: 'cups', name: 'charred corn kernels' },
];

const SCALE_STEPS = [0.5, 1, 2, 3, 4];

function formatQty(value: number): string {
  if (Number.isInteger(value)) return String(value);
  if (Math.abs(value - 0.5) < 0.01) return '1/2';
  if (Math.abs(value - 0.75) < 0.01) return '3/4';
  if (Math.abs(value - 1.5) < 0.01) return '1 1/2';
  if (Math.abs(value - 2.5) < 0.01) return '2 1/2';
  return Number(value.toFixed(2)).toString();
}

export default function InteractivePlayground() {
  const [selectedFamilyIdx, setSelectedFamilyIdx] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [scaleIdx, setScaleIdx] = useState(1);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const family = MLC_COLOR_FAMILIES[selectedFamilyIdx];
  const scale = SCALE_STEPS[scaleIdx];

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1500);
    } catch {
      return;
    }
  };

  const toggleIngredient = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const swatches = [
    { role: 'Background', ...family.pastel, textColor: family.deep.hex },
    {
      role: 'Buttons & Accents',
      ...family.brand,
      textColor: family.name === 'Sunset' ? '#1B1714' : '#FFFFFF',
    },
    { role: 'Text on Pastel', ...family.deep, textColor: '#FFFFFF' },
  ];

  return (
    <div className="rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-5 sm:p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-neutral-200/80 dark:border-neutral-800 pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Interactive Preview
          </p>
          <h4 className="mt-1 text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            MyLifeCatcher Palette &amp; Live Recipe Card
          </h4>
        </div>

        <div
          role="tablist"
          aria-label="Color family"
          className="inline-flex rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/80 dark:bg-neutral-950 p-1 self-start"
        >
          {MLC_COLOR_FAMILIES.map((item, idx) => {
            const isActive = idx === selectedFamilyIdx;
            return (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedFamilyIdx(idx)}
                className={`relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-neutral-950 dark:text-white'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mlc-color-pill"
                    transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                    className="absolute inset-0 rounded-md bg-white dark:bg-neutral-800 shadow-sm"
                  />
                )}
                <span
                  className="relative z-10 h-2.5 w-2.5 rounded-full ring-1 ring-black/10"
                  style={{ backgroundColor: item.brand.hex }}
                />
                <span className="relative z-10">{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {swatches.map((swatch) => {
            const isCopied = copiedKey === swatch.key;
            return (
              <motion.button
                key={swatch.key}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleCopy(swatch.hex, swatch.key)}
                className="group flex flex-col justify-between rounded-xl p-3.5 text-left ring-1 ring-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 min-h-[120px]"
                style={{
                  backgroundColor: swatch.hex,
                  color: swatch.textColor,
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider opacity-80">
                    {swatch.role}
                  </span>
                  <span className="opacity-70 group-hover:opacity-100 transition-opacity">
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </span>
                </div>
                <div className="mt-4">
                  <div className="text-xs font-medium">{swatch.label}</div>
                  <div className="mt-0.5 font-mono text-xs font-semibold tracking-tight">
                    {isCopied ? 'Copied!' : swatch.hex}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          layout
          className="lg:col-span-6 flex flex-col justify-between rounded-xl p-4 sm:p-5 transition-colors duration-300 ring-1 ring-black/5"
          style={{
            backgroundColor: family.pastel.hex,
            color: family.deep.hex,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                style={{
                  backgroundColor: family.brand.hex,
                  color: family.name === 'Sunset' ? '#1B1714' : '#FFFFFF',
                }}
              >
                {family.sampleBadge}
              </span>
              <span className="font-mono text-[10px] font-medium opacity-80">
                Contrast {family.contrastDeepOnPastel}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-1.5 py-1 text-neutral-900 shadow-sm">
              <button
                type="button"
                aria-label="Decrease serving scale"
                disabled={scaleIdx === 0}
                onClick={() => setScaleIdx((i) => Math.max(0, i - 1))}
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-neutral-700 transition-colors hover:bg-neutral-100 disabled:opacity-35"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="min-w-[2.2rem] text-center font-mono text-xs font-semibold">
                {scale}x
              </span>
              <button
                type="button"
                aria-label="Increase serving scale"
                disabled={scaleIdx === SCALE_STEPS.length - 1}
                onClick={() =>
                  setScaleIdx((i) => Math.min(SCALE_STEPS.length - 1, i + 1))
                }
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-neutral-700 transition-colors hover:bg-neutral-100 disabled:opacity-35"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>

          <p className="mt-3 font-editorial italic text-xl leading-snug">
            Street Corn Chicken Tacos
          </p>

          <ul className="mt-2.5 space-y-1.5">
            {SAMPLE_INGREDIENTS.map((ing) => {
              const checked = Boolean(checkedIds[ing.id]);
              const scaledQty = formatQty(ing.baseQty * scale);
              return (
                <li key={ing.id}>
                  <button
                    type="button"
                    onClick={() => toggleIngredient(ing.id)}
                    className="flex w-full items-center gap-2.5 rounded-lg bg-white/60 hover:bg-white/85 px-2.5 py-1.5 text-left text-xs transition-colors"
                  >
                    <span
                      className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors"
                      style={{
                        borderColor: family.deep.hex,
                        backgroundColor: checked ? family.brand.hex : 'transparent',
                        color:
                          checked && family.name === 'Sunset'
                            ? '#1B1714'
                            : '#FFFFFF',
                      }}
                    >
                      {checked && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                    </span>
                    <span
                      className={`transition-opacity ${
                        checked ? 'line-through opacity-50' : 'opacity-95'
                      }`}
                    >
                      <strong className="font-mono font-semibold">{scaledQty}</strong>{' '}
                      {ing.unit} {ing.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
