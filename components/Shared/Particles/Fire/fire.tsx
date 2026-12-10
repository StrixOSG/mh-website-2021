import React, { useEffect, useRef } from 'react';

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  hue: number;
}

export default function Fire({ className = '', id = 'fire' }: { className?: string; id?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    const embers: Ember[] = [];
    let lastSpawn = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width || 56));
      canvas.height = Math.max(1, Math.floor(rect.height || 208));
    };

    const spawnEmber = () => {
      embers.push({
        x: canvas.width * 0.5 + (Math.random() - 0.5) * 6,
        y: canvas.height * 0.9,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -(0.6 + Math.random() * 0.8),
        radius: 4 + Math.random() * 4,
        life: 0,
        maxLife: 90 + Math.random() * 55,
        hue: 220,
      });
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (now - lastSpawn > 160) {
        spawnEmber();
        lastSpawn = now;
      }

      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.life += 1;
        e.vy -= 0.012;
        e.x += e.vx;
        e.y += e.vy;
        e.hue = (e.hue - 1.1 + 360) % 360;

        const progress = e.life / e.maxLife;
        if (progress >= 1 || e.y < -10) {
          embers.splice(i, 1);
          continue;
        }

        const alpha = 1 - progress;
        const r = Math.max(1, e.radius * (1 - progress * 0.55));
        ctx.beginPath();
        ctx.arc(e.x, e.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${e.hue.toFixed(0)}, 75%, 56%, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    resize();
    animationFrameId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      id={id}
      ref={canvasRef}
      aria-hidden="true"
      className={`${className} pointer-events-none`}
    />
  );
}
