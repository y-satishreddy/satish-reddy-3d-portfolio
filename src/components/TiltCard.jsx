import { useEffect, useRef } from 'react';

export default function TiltCard({
  children,
  className = '',
  maxTilt = 6.5,
  scale = 1.015,
}) {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isTouch) return undefined;

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let currentScale = 1;
    let targetScale = 1;
    let rafId = null;

    const animate = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      currentScale += (targetScale - currentScale) * 0.14;

      el.style.transform = `perspective(1100px) rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(
        2
      )}deg) scale3d(${currentScale.toFixed(4)}, ${currentScale.toFixed(4)}, 1)`;

      const settled =
        Math.abs(targetX - currentX) < 0.02 &&
        Math.abs(targetY - currentY) < 0.02 &&
        Math.abs(targetScale - currentScale) < 0.0005;

      if (!settled) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const onPointerMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      targetY = (px - 0.5) * (maxTilt * 2);
      targetX = (0.5 - py) * (maxTilt * 2);
      targetScale = scale;

      startLoop();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      targetScale = 1;
      startLoop();
    };

    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerleave', onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [maxTilt, scale]);

  return (
    <div
      ref={cardRef}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      className={`relative transition-shadow duration-300 ${className}`}
    >
      {children}
    </div>
  );
}
