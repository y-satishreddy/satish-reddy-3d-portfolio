import { useEffect, useRef, useState } from 'react';

/**
 * Reusable interactive 3D perspective card with pointer-driven tilt,
 * radial glare highlight, border glow, and prefers-reduced-motion fallback.
 */
export default function TiltCard3D({
  children,
  className = '',
  maxTilt = 10,
  depth = 14,
  glare = true,
  as: Component = 'div',
  style = {},
  onPointerMove,
  onPointerLeave,
  ...rest
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const handlePointerMove = (event) => {
    onPointerMove?.(event);
    if (reducedMotion || event.pointerType === 'touch') return;

    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    card.style.transition = 'transform 90ms cubic-bezier(0.22, 1, 0.36, 1)';
    card.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(
      2
    )}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(${depth}px)`;

    if (glare && glareRef.current) {
      const gx = (px * 100).toFixed(1);
      const gy = (py * 100).toFixed(1);
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(circle 280px at ${gx}% ${gy}%, rgba(255, 255, 255, 0.14), rgba(34, 211, 238, 0.06) 40%, transparent 72%)`;
    }
  };

  const handlePointerLeave = (event) => {
    onPointerLeave?.(event);
    const card = cardRef.current;
    if (card) {
      card.style.transition = 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)';
      card.style.transform =
        'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <Component
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`glass-panel preserve-3d group relative overflow-hidden rounded-2xl will-change-transform ${className}`}
      style={{
        transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        ...style,
      }}
      {...rest}
    >
      {/* Subtle accent border halo on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          boxShadow: 'inset 0 0 0 1px var(--accent), 0 0 34px -14px var(--glow)',
        }}
      />

      {/* Dynamic pointer-tracked radial glare */}
      {glare && !reducedMotion && (
        <span
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-2xl opacity-0 transition-opacity duration-300"
        />
      )}

      <div className="relative z-20 h-full">{children}</div>
    </Component>
  );
}
