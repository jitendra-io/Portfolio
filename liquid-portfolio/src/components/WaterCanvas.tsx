import React, { useEffect, useRef } from 'react';
import { type ThemeMode } from '../data/portfolio';

interface WaterCanvasProps {
  theme: ThemeMode;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

interface CausticOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: number;
}

export const WaterCanvas: React.FC<WaterCanvasProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const ripples: Ripple[] = [];
    const orbs: CausticOrb[] = Array.from({ length: 6 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.min(width, height) * (0.28 + Math.random() * 0.2),
      hue: 185 + i * 11,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    let lastMove = 0;
    const spawnRipple = (x: number, y: number, strong = false) => {
      ripples.push({
        x,
        y,
        radius: 4,
        maxRadius: strong ? 190 : 95,
        alpha: strong ? 0.42 : 0.22,
        speed: strong ? 2.6 : 1.5,
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMove > 55) {
        spawnRipple(e.clientX, e.clientY, false);
        lastMove = now;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      spawnRipple(e.clientX, e.clientY, true);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerdown', handlePointerDown);

    let tick = 0;
    const render = () => {
      tick += 0.008;
      ctx.clearRect(0, 0, width, height);

      // 1. Drifting watery caustic orbs
      ctx.globalCompositeOperation = theme === 'abyss' ? 'screen' : 'multiply';
      for (const orb of orbs) {
        orb.x += orb.vx + Math.sin(tick + orb.hue) * 0.25;
        orb.y += orb.vy + Math.cos(tick + orb.hue) * 0.25;

        if (orb.x < -orb.radius) orb.x = width + orb.radius;
        if (orb.x > width + orb.radius) orb.x = -orb.radius;
        if (orb.y < -orb.radius) orb.y = height + orb.radius;
        if (orb.y > height + orb.radius) orb.y = -orb.radius;

        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
        if (theme === 'abyss') {
          grad.addColorStop(0, `hsla(${orb.hue}, 92%, 58%, 0.22)`);
          grad.addColorStop(0.55, `hsla(${orb.hue + 14}, 85%, 38%, 0.09)`);
          grad.addColorStop(1, 'hsla(210, 90%, 10%, 0)');
        } else {
          grad.addColorStop(0, `hsla(${orb.hue}, 82%, 62%, 0.18)`);
          grad.addColorStop(0.6, `hsla(${orb.hue + 10}, 70%, 78%, 0.08)`);
          grad.addColorStop(1, 'hsla(200, 60%, 96%, 0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Subtle animated water-surface caustic lines
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const yBase = (height / 5) * (i + 1);
        for (let x = 0; x <= width; x += 48) {
          const y =
            yBase +
            Math.sin(x * 0.004 + tick * 1.4 + i) * 26 +
            Math.cos(x * 0.009 - tick + i * 2) * 14;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          theme === 'abyss'
            ? 'rgba(125, 211, 252, 0.05)'
            : 'rgba(14, 116, 144, 0.06)';
        ctx.stroke();
      }

      // 3. Interactive water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        r.alpha *= 0.965;

        if (r.radius >= r.maxRadius || r.alpha < 0.01) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle =
          theme === 'abyss'
            ? `rgba(165, 243, 252, ${r.alpha})`
            : `rgba(2, 132, 199, ${r.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Inner harmonic ring
        if (r.radius > 16) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.68, 0, Math.PI * 2);
          ctx.strokeStyle =
            theme === 'abyss'
              ? `rgba(56, 189, 248, ${r.alpha * 0.5})`
              : `rgba(14, 165, 233, ${r.alpha * 0.45})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="water-canvas" aria-hidden="true" />;
};