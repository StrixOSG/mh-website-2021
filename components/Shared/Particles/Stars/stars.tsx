import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  radius: number;
  opacity: number;
  opacityDir: number;
  opacitySpeed: number;
}

export default function Stars() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    const mouse = { x: -9999, y: -9999, active: false };

    const initStars = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight * 3.2;
      canvas.width = width;
      canvas.height = height;

      const areaCount = Math.min(240, Math.max(80, Math.floor((width * height) / 14000)));
      stars = Array.from({ length: areaCount }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = (prefersReducedMotion ? 0.03 : 0.12) * (0.4 + Math.random() * 0.8);
        const baseRadius = 1 + Math.random() * 2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          baseRadius,
          radius: baseRadius,
          opacity: Math.random(),
          opacityDir: Math.random() > 0.5 ? 1 : -1,
          opacitySpeed: (prefersReducedMotion ? 0.002 : 0.008) * (0.5 + Math.random()),
        };
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      for (const s of stars) {
        const dx = s.x - cx;
        const dy = s.y - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 240) {
          const force = (1 - dist / 240) * 3.5;
          s.vx += (dx / dist) * force;
          s.vy += (dy / dist) * force;
        }
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;

        const speed = Math.hypot(s.vx, s.vy);
        if (speed > 0.25) {
          s.vx *= 0.96;
          s.vy *= 0.96;
        }

        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        s.opacity += s.opacityDir * s.opacitySpeed;
        if (s.opacity >= 1) {
          s.opacity = 1;
          s.opacityDir = -1;
        } else if (s.opacity <= 0.1) {
          s.opacity = 0.1;
          s.opacityDir = 1;
        }

        let drawOpacity = s.opacity;
        let drawRadius = s.baseRadius;
        if (mouse.active) {
          const dist = Math.hypot(s.x - mouse.x, s.y - mouse.y);
          if (dist < 180) {
            const factor = dist / 180;
            drawOpacity *= factor;
            drawRadius *= 0.4 + 0.6 * factor;
          }
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, drawRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${drawOpacity.toFixed(3)})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    initStars();
    render();

    window.addEventListener('resize', initStars);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('click', handleClick);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', initStars);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <canvas
      id="stars"
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block"
    />
  );
}
