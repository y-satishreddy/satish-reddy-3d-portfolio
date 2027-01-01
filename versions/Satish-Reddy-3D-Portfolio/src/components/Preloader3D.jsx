import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import BrandLogo from './BrandLogo';

/**
 * 3D kinetic intro curtain with rotating SR prism logo,
 * animated 00% -> 100% progress counter, and smooth GSAP exit reveal.
 */
export default function Preloader3D({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const containerRef = useRef(null);
  const coreRef = useRef(null);
  const hasCompletedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const finish = () => {
      if (hasCompletedRef.current) return;
      hasCompletedRef.current = true;
      setIsDone(true);
      onCompleteRef.current?.();
    };

    if (prefersReduced) {
      finish();
      return undefined;
    }

    let rafId = 0;
    let exitTimeoutId = 0;
    const countDurationMs = 900;
    const startTime = performance.now();

    const ctx = gsap.context(() => {
      if (coreRef.current) {
        gsap.fromTo(
          coreRef.current,
          { opacity: 0, scale: 0.88, y: 14 },
          { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power3.out' }
        );
      }
    }, containerRef);

    const triggerExit = () => {
      if (!containerRef.current) {
        finish();
        return;
      }

      ctx.add(() => {
        const tl = gsap.timeline({
          onComplete: finish,
        });

        if (coreRef.current) {
          tl.to(coreRef.current, {
            opacity: 0,
            scale: 1.06,
            y: -16,
            duration: 0.25,
            ease: 'power2.in',
          });
        }

        tl.to(
          containerRef.current,
          {
            yPercent: -100,
            opacity: 0.92,
            duration: 0.42,
            ease: 'power4.inOut',
          },
          '-=0.1'
        );
      });
    };

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / countDurationMs);
      // Smooth easeOutCubic progression
      const eased = 1 - Math.pow(1 - t, 3);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        exitTimeoutId = window.setTimeout(triggerExit, 80);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    // Safety guard to ensure preloader always completes cleanly
    const safetyTimer = window.setTimeout(finish, 2400);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimeoutId);
      window.clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, []);

  if (isDone) return null;

  const formattedProgress = String(progress).padStart(2, '0');

  return (
    <div
      ref={containerRef}
      role="status"
      aria-live="polite"
      aria-label={`Loading Satish Reddy portfolio: ${formattedProgress} percent`}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#05070d] px-6 select-none"
    >
      {/* Ambient spatial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-25 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, var(--accent) 0%, var(--accent-2) 55%, transparent 78%)',
        }}
      />

      {/* Subtle scanline texture */}
      <div aria-hidden="true" className="scanline-overlay absolute inset-0" />

      <div
        ref={coreRef}
        className="relative z-10 flex flex-col items-center gap-7 perspective-1200"
      >
        {/* Rotating 3D SR Isometric Prism */}
        <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03] shadow-[0_0_50px_-12px_var(--glow)] preserve-3d">
          <BrandLogo size="lg" showWordmark={false} animated />
        </div>

        {/* Identity & Counter */}
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="font-mono text-[11px] tracking-[0.28em] text-slate-400 uppercase">
            Initializing Spatial Canvas
          </p>
          <div className="flex items-baseline gap-1 font-display text-4xl font-extrabold tracking-tight text-[#f8fafc] sm:text-5xl">
            <span className="tabular-nums text-gradient-prism">
              {formattedProgress}
            </span>
            <span className="font-mono text-lg font-medium text-[var(--accent)]">
              %
            </span>
          </div>
        </div>

        {/* Progress Track */}
        <div className="h-1 w-56 overflow-hidden rounded-full bg-white/10 sm:w-64">
          <div
            className="h-full rounded-full transition-[width] duration-75 ease-out"
            style={{
              width: `${progress}%`,
              background:
                'linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent-3))',
              boxShadow: '0 0 14px var(--glow)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
