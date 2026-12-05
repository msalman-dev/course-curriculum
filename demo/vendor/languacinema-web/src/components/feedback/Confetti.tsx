'use client';

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react';

export interface ConfettiHandle {
  /** Bursts confetti from a point (0–1 of the viewport), default the upper middle. */
  burst: (options?: { x?: number; y?: number; count?: number }) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  spin: number;
  color: string;
  shape: 'rect' | 'circle';
  life: number;
}

const TOKENS = ['primary', 'reward', 'success', 'streak', 'info'];

/** One full-screen canvas, mounted once by ExperienceProvider. Draws nothing until burst. */
export const Confetti = forwardRef<ConfettiHandle>(function Confetti(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const frame = useRef<number | null>(null);

  const step = useCallback(() => {
    const canvas = canvasRef.current;
    const g = canvas?.getContext('2d');
    if (!canvas || !g) return;
    g.clearRect(0, 0, canvas.width, canvas.height);
    const dpr = window.devicePixelRatio || 1;
    particles.current = particles.current.filter((p) => p.life > 0 && p.y < canvas.height / dpr + 40);
    for (const p of particles.current) {
      p.vy += 0.32;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.spin;
      p.life -= 1;
      g.save();
      g.globalAlpha = Math.min(1, p.life / 30);
      g.translate(p.x * dpr, p.y * dpr);
      g.rotate(p.rotation);
      g.fillStyle = p.color;
      if (p.shape === 'rect') g.fillRect((-p.size / 2) * dpr, (-p.size / 4) * dpr, p.size * dpr, (p.size / 2) * dpr);
      else {
        g.beginPath();
        g.arc(0, 0, (p.size / 3) * dpr, 0, Math.PI * 2);
        g.fill();
      }
      g.restore();
    }
    frame.current = particles.current.length > 0 ? requestAnimationFrame(step) : null;
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      burst: ({ x = 0.5, y = 0.3, count = 140 } = {}) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        const styles = getComputedStyle(document.documentElement);
        const colors = TOKENS.map((t) => `hsl(${styles.getPropertyValue(`--${t}`).trim()})`);
        const ox = window.innerWidth * x;
        const oy = window.innerHeight * y;
        for (let i = 0; i < count; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 4 + Math.random() * 9;
          particles.current.push({
            x: ox,
            y: oy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 6,
            size: 7 + Math.random() * 7,
            rotation: Math.random() * Math.PI,
            spin: (Math.random() - 0.5) * 0.3,
            color: colors[i % colors.length] ?? 'gold',
            shape: Math.random() > 0.3 ? 'rect' : 'circle',
            life: 110 + Math.random() * 60,
          });
        }
        if (frame.current == null) frame.current = requestAnimationFrame(step);
      },
    }),
    [step]
  );

  useEffect(
    () => () => {
      if (frame.current != null) cancelAnimationFrame(frame.current);
    },
    []
  );

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[100] h-full w-full" />;
});
