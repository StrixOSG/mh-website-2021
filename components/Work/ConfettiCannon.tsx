'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRotation: number;
  tilt: number;
  vTilt: number;
  opacity: number;
  shape: 'rect' | 'circle';
}

const CELEBRATION_COLORS = [
  '#10B981',
  '#34D399',
  '#14B8A6',
  '#FF6363',
  '#FFB74A',
  '#FCCA46',
  '#7100E2',
];

export default function ConfettiCannon({
  burstKey,
  onDone,
}: {
  burstKey: number;
  onDone?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (burstKey <= 0) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onDone?.();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const particles: Particle[] = [];
    const spawnCannon = (originX: number, dirX: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const spreadAngle = -Math.PI / 2 + dirX * (0.35 + Math.random() * 0.55) + (Math.random() - 0.5) * 0.45;
        const speed = 11 + Math.random() * 14;
        particles.push({
          x: originX,
          y: canvas.height - 20,
          vx: Math.cos(spreadAngle) * speed,
          vy: Math.sin(spreadAngle) * speed,
          size: 6 + Math.random() * 6,
          color: CELEBRATION_COLORS[i % CELEBRATION_COLORS.length],
          rotation: Math.random() * Math.PI * 2,
          vRotation: (Math.random() - 0.5) * 0.25,
          tilt: Math.random() * Math.PI * 2,
          vTilt: 0.08 + Math.random() * 0.14,
          opacity: 1,
          shape: i % 4 === 0 ? 'circle' : 'rect',
        });
      }
    };

    spawnCannon(canvas.width * 0.1, 1, 70);
    spawnCannon(canvas.width * 0.9, -1, 70);
    spawnCannon(canvas.width * 0.5, 0, 50);

    const startTime = performance.now();
    let frameId = 0;

    const render = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let aliveCount = 0;

      for (const p of particles) {
        p.vy += 0.34;
        p.vx *= 0.988;
        p.vy *= 0.992;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRotation;
        p.tilt += p.vTilt;

        if (elapsed > 2600) {
          p.opacity = Math.max(0, p.opacity - 0.018);
        }

        if (p.opacity > 0.01 && p.y < canvas.height + 40) {
          aliveCount += 1;
          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const scaleY = Math.cos(p.tilt);
            ctx.scale(1, Math.max(0.2, Math.abs(scaleY)));
            ctx.fillRect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.7);
          }
          ctx.restore();
        }
      }

      if (aliveCount > 0 && elapsed < 5200) {
        frameId = window.requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        onDone?.();
      }
    };

    window.addEventListener('resize', resize);
    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [burstKey, onDone]);

  if (burstKey <= 0) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
