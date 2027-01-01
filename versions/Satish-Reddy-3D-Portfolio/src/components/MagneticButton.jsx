import { isValidElement, useEffect, useRef } from 'react';
import gsap from 'gsap';

const VARIANT_CLASSES = {
  primary:
    'btn-3d text-[#05070d] font-semibold border border-white/25 shadow-[0_12px_30px_-10px_var(--glow)]',
  glass:
    'btn-3d glass-panel text-[#f8fafc] font-medium border border-white/15 hover:border-[var(--accent)]',
  ghost:
    'text-slate-200 font-medium border border-white/10 bg-white/[0.02] hover:bg-white/[0.07] hover:text-[#f8fafc] hover:border-white/25 transition-colors duration-200',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-xs gap-2 rounded-xl',
  md: 'px-5 py-2.5 text-sm gap-2.5 rounded-xl',
  lg: 'px-6 py-3.5 text-sm sm:text-base gap-3 rounded-2xl',
};

/**
 * GSAP-powered magnetic pull & tactile 3D push button/link.
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  strength = 0.28,
  type = 'button',
  disabled = false,
  target,
  rel,
  className = '',
  style = {},
  ...rest
}) {
  const rootRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    const inner = contentRef.current;
    if (!el || disabled || typeof window === 'undefined') return undefined;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    if (prefersReduced || !finePointer) return undefined;

    let quickX;
    let quickY;
    let innerX;
    let innerY;

    const ctx = gsap.context(() => {
      quickX = gsap.quickTo(el, 'x', {
        duration: 0.4,
        ease: 'power3.out',
      });
      quickY = gsap.quickTo(el, 'y', {
        duration: 0.4,
        ease: 'power3.out',
      });

      if (inner) {
        innerX = gsap.quickTo(inner, 'x', {
          duration: 0.4,
          ease: 'power3.out',
        });
        innerY = gsap.quickTo(inner, 'y', {
          duration: 0.4,
          ease: 'power3.out',
        });
      }
    }, rootRef);

    const handlePointerMove = (event) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const offsetX = event.clientX - (rect.left + rect.width / 2);
      const offsetY = event.clientY - (rect.top + rect.height / 2);

      quickX?.(offsetX * strength);
      quickY?.(offsetY * strength);
      innerX?.(offsetX * (strength * 0.45));
      innerY?.(offsetY * (strength * 0.45));
    };

    const handlePointerLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: 'elastic.out(1, 0.45)',
        overwrite: 'auto',
      });
      if (inner) {
        gsap.to(inner, {
          x: 0,
          y: 0,
          duration: 0.55,
          ease: 'elastic.out(1, 0.45)',
          overwrite: 'auto',
        });
      }
    };

    el.addEventListener('pointermove', handlePointerMove);
    el.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      el.removeEventListener('pointermove', handlePointerMove);
      el.removeEventListener('pointerleave', handlePointerLeave);
      ctx.revert();
    };
  }, [disabled, strength]);

  const renderIcon = () => {
    if (!icon) return null;
    if (isValidElement(icon)) return icon;
    const IconComponent = icon;
    return (
      <IconComponent
        aria-hidden="true"
        className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    );
  };

  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  const primaryBg =
    variant === 'primary'
      ? {
          background:
            'linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)',
        }
      : {};

  const sharedClasses = `group relative inline-flex items-center justify-center font-tech tracking-wide cursor-pointer select-none overflow-hidden whitespace-nowrap active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${variantClass} ${sizeClass} ${className}`;

  const innerMarkup = (
    <>
      {/* Sheen sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <span
        ref={contentRef}
        className="relative z-10 inline-flex items-center gap-2"
      >
        {iconPosition === 'left' && renderIcon()}
        <span>{children}</span>
        {iconPosition === 'right' && renderIcon()}
      </span>
    </>
  );

  if (href) {
    const computedRel =
      target === '_blank' ? rel || 'noopener noreferrer' : rel;

    return (
      <a
        ref={rootRef}
        href={href}
        target={target}
        rel={computedRel}
        onClick={onClick}
        data-cursor="interactive"
        className={sharedClasses}
        style={{ ...primaryBg, ...style }}
        {...rest}
      >
        {innerMarkup}
      </a>
    );
  }

  return (
    <button
      ref={rootRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      data-cursor="interactive"
      className={sharedClasses}
      style={{ ...primaryBg, ...style }}
      {...rest}
    >
      {innerMarkup}
    </button>
  );
}
