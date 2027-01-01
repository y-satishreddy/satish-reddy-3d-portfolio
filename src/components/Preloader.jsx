import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      onComplete?.();
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      const t = setTimeout(() => onComplete?.(), 250);
      return () => clearTimeout(t);
    }

    // Exit right after the 1.75s l19 Loading... text sweeps completely out
    const exitTimer = gsap.delayedCall(1.75, () => {
      gsap.to(root, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.out',
        onComplete: () => onComplete?.(),
      });
    });

    return () => {
      exitTimer.kill();
      gsap.killTweensOf(root);
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-cream"
    >
      <div className="loader" aria-hidden="true" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
