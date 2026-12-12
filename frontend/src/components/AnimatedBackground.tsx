import { useEffect, useRef } from 'react';
import { usePreferences } from '../hooks/usePreferences';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

const PARTICLE_COLORS = [
  'rgba(99, 102, 241, 0.34)',   // Soft indigo
  'rgba(129, 140, 248, 0.32)',  // Lavender indigo
  'rgba(59, 130, 246, 0.24)',   // Pastel blue
  'rgba(20, 184, 166, 0.24)',   // Soft mint
];

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { preferences } = usePreferences();
  const reducedMotion = usePrefersReducedMotion(preferences.reduceMotion);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const isMobile = width < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const particleCount = reducedMotion ? (isMobile ? 12 : 22) : isMobile ? 18 : 38;
    const maxDistance = isMobile ? 115 : 155;

    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (isMobile ? 0.22 : 0.32),
      vy: (Math.random() - 0.5) * (isMobile ? 0.22 : 0.32),
      radius: 1.8 + (i % 3) * 0.9,
      color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        // Draw faint network connections
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.16;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      // Draw particles on top of connecting lines
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    const handleResize = () => {
      resizeCanvas();
      if (reducedMotion) {
        drawFrame();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#F8FAFC]"
      aria-hidden="true"
    >
      {/* Subtle soft ambient gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 18%, rgba(224, 231, 255, 0.72) 0%, transparent 48%), radial-gradient(circle at 84% 20%, rgba(219, 234, 254, 0.72) 0%, transparent 45%), radial-gradient(circle at 78% 82%, rgba(204, 251, 241, 0.58) 0%, transparent 48%), radial-gradient(circle at 16% 84%, rgba(252, 231, 243, 0.58) 0%, transparent 46%)',
        }}
      />

      {/* Slowly moving pastel gradient blobs */}
      <div
        className="np-blob-1 absolute -top-28 -left-24 h-[26rem] w-[26rem] sm:h-[34rem] sm:w-[34rem] rounded-full opacity-75 blur-3xl"
        style={{ background: 'radial-gradient(circle, #E0E7FF 0%, rgba(224,231,255,0) 70%)' }}
      />
      <div
        className="np-blob-2 absolute top-1/4 -right-24 h-[24rem] w-[24rem] sm:h-[32rem] sm:w-[32rem] rounded-full opacity-70 blur-3xl"
        style={{ background: 'radial-gradient(circle, #DBEAFE 0%, rgba(219,234,254,0) 70%)' }}
      />
      <div
        className="np-blob-3 hidden sm:block absolute -bottom-28 left-1/4 h-[28rem] w-[28rem] rounded-full opacity-65 blur-3xl"
        style={{ background: 'radial-gradient(circle, #CCFBF1 0%, rgba(204,251,241,0) 70%)' }}
      />
      <div
        className="np-blob-2 hidden md:block absolute bottom-10 right-1/4 h-[22rem] w-[22rem] rounded-full opacity-55 blur-3xl"
        style={{ background: 'radial-gradient(circle, #FCE7F3 0%, rgba(252,231,243,0) 70%)' }}
      />

      {/* Slowly drifting abstract geometric outlines (desktop & tablet only for clean mobile performance) */}
      <svg
        className="np-shape-drift hidden sm:block absolute top-[14%] left-[10%] h-20 w-20 text-[#6366F1]/15"
        viewBox="0 0 80 80"
        fill="none"
      >
        <rect x="10" y="10" width="60" height="60" rx="16" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <svg
        className="np-shape-drift hidden md:block absolute bottom-[16%] right-[12%] h-24 w-24 text-[#6366F1]/12"
        style={{ animationDelay: '-7s' }}
        viewBox="0 0 96 96"
        fill="none"
      >
        <polygon points="48,8 88,76 8,76" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <svg
        className="np-shape-drift hidden lg:block absolute top-[58%] left-[7%] h-16 w-16 text-[#0EA5E9]/15"
        style={{ animationDelay: '-12s' }}
        viewBox="0 0 64 64"
        fill="none"
      >
        <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>

      {/* Canvas network particles and faint connecting lines */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />
    </div>
  );
}
