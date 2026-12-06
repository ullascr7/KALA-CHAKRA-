import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  driftX: number;
  driftY: number;
  isGold: boolean;
}

export function CosmicCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars: Star[] = [];

    const initStars = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(180, Math.floor((width * height) / 9500));
      stars = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() < 0.14 ? 1.5 + Math.random() * 0.8 : 0.6 + Math.random() * 0.9,
        baseAlpha: 0.18 + Math.random() * 0.55,
        twinkleSpeed: 0.4 + Math.random() * 1.4,
        twinklePhase: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.06,
        driftY: -0.03 - Math.random() * 0.06,
        isGold: i % 5 === 0,
      }));
    };

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);

      // Deep subtle radial nebula glow (midnight blue + faint cosmic violet/amber)
      const grad1 = ctx.createRadialGradient(
        width * 0.5,
        height * 0.18,
        0,
        width * 0.5,
        height * 0.18,
        Math.max(width, height) * 0.65
      );
      grad1.addColorStop(0, 'rgba(76, 29, 149, 0.12)');
      grad1.addColorStop(0.45, 'rgba(15, 23, 62, 0.14)');
      grad1.addColorStop(1, 'rgba(6, 9, 24, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const t = timeMs * 0.001;
      for (const star of stars) {
        if (!prefersReducedMotion) {
          star.x += star.driftX;
          star.y += star.driftY;
          if (star.y < -4) star.y = height + 4;
          if (star.x < -4) star.x = width + 4;
          if (star.x > width + 4) star.x = -4;
        }

        const twinkle = prefersReducedMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(t * star.twinkleSpeed + star.twinklePhase);
        const alpha = star.baseAlpha * twinkle;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.isGold
          ? `rgba(245, 208, 97, ${alpha.toFixed(3)})`
          : `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    initStars();
    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      animationFrameId = window.requestAnimationFrame(drawFrame);
    }

    const handleResize = () => {
      initStars();
      if (prefersReducedMotion) drawFrame(0);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
