import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, select, [data-cursor="interactive"]';

/**
 * Smooth dual-ring magnetic cursor for fine-pointer desktop devices.
 * Automatically hidden on touch / coarse-pointer devices.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const pointerQuery = window.matchMedia('(pointer: fine)');
    const hoverQuery = window.matchMedia('(hover: hover)');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncAvailability = () => {
      setEnabled(pointerQuery.matches && hoverQuery.matches);
    };

    syncAvailability();

    pointerQuery.addEventListener('change', syncAvailability);
    hoverQuery.addEventListener('change', syncAvailability);

    return () => {
      pointerQuery.removeEventListener('change', syncAvailability);
      hoverQuery.removeEventListener('change', syncAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let isVisible = false;
    let isInteractive = false;
    let isPressed = false;
    let rafId = 0;

    const updateVisibility = (visible) => {
      isVisible = visible;
      const opacity = visible ? '1' : '0';
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;
    };

    const applyVisualState = () => {
      const ringScale = isPressed ? 0.82 : isInteractive ? 1.65 : 1;
      const dotScale = isPressed ? 1.4 : isInteractive ? 0.5 : 1;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      ring.style.borderColor = isInteractive
        ? 'var(--accent)'
        : 'rgba(248, 250, 252, 0.35)';
      ring.style.backgroundColor = isInteractive
        ? 'rgba(34, 211, 238, 0.08)'
        : 'transparent';
    };

    const onPointerMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!isVisible) updateVisibility(true);

      const target = event.target;
      isInteractive =
        target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR));

      if (reducedMotion) {
        ringX = mouseX;
        ringY = mouseY;
        applyVisualState();
      }
    };

    const onPointerDown = () => {
      isPressed = true;
      if (reducedMotion) applyVisualState();
    };

    const onPointerUp = () => {
      isPressed = false;
      if (reducedMotion) applyVisualState();
    };

    const onMouseLeave = () => {
      updateVisibility(false);
    };

    const onMouseEnter = () => {
      updateVisibility(true);
    };

    const loop = () => {
      const ease = 0.18;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;
      applyVisualState();
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
    >
      {/* Outer Magnetic Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-9 w-9 rounded-full border border-white/35 opacity-0 transition-[border-color,background-color,opacity] duration-200 will-change-transform"
        style={{
          boxShadow: '0 0 20px -6px var(--glow)',
        }}
      />
      {/* Inner Precision Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full opacity-0 transition-opacity duration-200 will-change-transform"
        style={{
          backgroundColor: 'var(--accent)',
          boxShadow: '0 0 10px var(--accent)',
        }}
      />
    </div>
  );
}
