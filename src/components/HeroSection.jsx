import { useEffect, useRef } from 'react';
import { ArrowDownRight, ChevronDown, Download } from 'lucide-react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection({ onNavigate, ready }) {
  const heroRef = useRef(null);
  const bgLayerRef = useRef(null);
  const contentLayerRef = useRef(null);

  // Multi-plane 3D mouse parallax on the photographic banner
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isTouch) return undefined;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    const animateParallax = () => {
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;

      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `perspective(1400px) translate3d(${(
          -currentX * 20
        ).toFixed(2)}px, ${(-currentY * 14).toFixed(2)}px, 0) scale(1.07) rotateX(${(
          currentY * 1.4
        ).toFixed(2)}deg) rotateY(${(-currentX * 1.6).toFixed(2)}deg)`;
      }
      if (contentLayerRef.current) {
        contentLayerRef.current.style.transform = `perspective(1200px) translate3d(${(
          currentX * 18
        ).toFixed(2)}px, ${(currentY * 12).toFixed(2)}px, 0) rotateX(${(
          -currentY * 1.9
        ).toFixed(2)}deg) rotateY(${(currentX * 2.1).toFixed(2)}deg)`;
      }

      const settled =
        Math.abs(targetX - currentX) < 0.0005 && Math.abs(targetY - currentY) < 0.0005;
      if (!settled) {
        rafId = requestAnimationFrame(animateParallax);
      } else {
        rafId = null;
      }
    };

    const startParallax = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(animateParallax);
      }
    };

    const onPointerMove = (e) => {
      const rect = el.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / rect.width - 0.5;
      targetY = (e.clientY - rect.top) / rect.height - 0.5;
      startParallax();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      startParallax();
    };

    el.addEventListener('pointermove', onPointerMove, { passive: true });
    el.addEventListener('pointerleave', onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  // Hide hero elements before Preloader completes (unless reduced motion)
  useEffect(() => {
    const root = heroRef.current;
    if (!root || ready) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    gsap.set(root.querySelectorAll('.banner-pill, .banner-copy, .banner-cta, .banner-scroll'), {
      opacity: 0,
      y: 22,
    });
    gsap.set(root.querySelectorAll('.banner-word'), {
      yPercent: 115,
      rotateX: -35,
      opacity: 0,
    });

    return undefined;
  }, [ready]);

  // Choreographed Hero Entrance + Count-Up Metrics when Preloader finishes
  useEffect(() => {
    const root = heroRef.current;
    if (!root || !ready) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (bgLayerRef.current) {
        tl.fromTo(
          bgLayerRef.current.querySelector('img'),
          { scale: 1.1 },
          { scale: 1, duration: 1.6, ease: 'power2.out' },
          0
        );
      }

      tl.fromTo(
        '.banner-pill',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65, clearProps: 'transform,opacity' },
        0.05
      )
        .fromTo(
          '.banner-word',
          { yPercent: 115, rotateX: -35, opacity: 0 },
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          },
          0.16
        )
        .fromTo(
          '.banner-copy',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7, clearProps: 'transform,opacity' },
          0.45
        )
        .fromTo(
          '.banner-cta',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, clearProps: 'transform,opacity' },
          0.56
        )
        .fromTo(
          '.banner-scroll',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform,opacity' },
          0.74
        );

      // Gentle continuous scroll-cue float
      gsap.to('.scroll-chevron', {
        y: 5,
        duration: 1.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.2,
      });
    }, root);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-espresso pt-24 pb-20 text-cream"
    >
      {/* Background Photographic Horizon with 3D Depth Parallax */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        style={{ transform: 'scale(1.07)' }}
      >
        <img
          src={`${import.meta.env.BASE_URL}assets/hero-banner.jpg`}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,17,14,0.62) 0%, rgba(31,27,22,0.38) 45%, rgba(20,17,14,0.82) 100%)',
          }}
        />
      </div>

      {/* Foreground 3D Parallax Content */}
      <div
        ref={contentLayerRef}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center will-change-transform sm:px-8"
      >
        {/* Role & Location Pill */}
        <div className="banner-pill inline-flex items-center gap-2.5 rounded-full border border-cream/25 bg-espresso/55 px-4 py-1.5 text-xs font-medium text-cream shadow-lg backdrop-blur-md">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
          </span>
          <span>{PROFILE.role} · {PROFILE.location}</span>
        </div>

        {/* Masked Kinetic Name Heading */}
        <h1
          className="mt-5 font-display text-5xl font-extrabold tracking-tight text-cream drop-shadow-[0_10px_28px_rgba(20,17,14,0.55)] sm:text-7xl lg:text-[5.25rem]"
          style={{ perspective: '900px' }}
        >
          <span className="inline-block overflow-hidden pb-2 align-bottom">
            <span className="banner-word inline-block">Satish</span>
          </span>{' '}
          <span className="inline-block overflow-hidden pb-2 align-bottom">
            <span className="banner-word inline-block text-orange">Reddy</span>
          </span>
        </h1>

        {/* Skill-Free Experience & Positioning Copy */}
        <p className="banner-copy mt-4 max-w-xl text-base leading-relaxed text-cream/95 drop-shadow-[0_2px_12px_rgba(20,17,14,0.65)] sm:text-lg">
          {PROFILE.heroSubtitle}
        </p>

        {/* Primary & Secondary Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <div className="banner-cta rounded-[15px] border border-cream/35 p-1 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5">
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-btn bg-orange px-6 py-3 text-sm font-semibold text-cream shadow-[0_10px_24px_rgba(237,124,50,0.35)] transition-colors duration-200 hover:bg-orange-hover focus:outline-none"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-500 group-hover:left-[140%]"
              />
              <span className="relative">Explore Projects</span>
              <ArrowDownRight
                className="relative h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <a
            href={PROFILE.cvPath}
            download="Satish_Reddy_CV.pdf"
            className="banner-cta group inline-flex items-center gap-2 rounded-btn border border-cream/35 bg-espresso/50 px-5 py-3 text-sm font-medium text-cream backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-orange hover:bg-espresso/70 hover:text-orange focus:outline-none"
          >
            <Download
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
            <span>Resume</span>
          </a>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        aria-label="Scroll to about section"
        className="banner-scroll absolute bottom-5 left-1/2 z-10 inline-flex -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-medium uppercase tracking-[0.18em] text-cream/80 transition-colors hover:text-orange focus:outline-none"
      >
        <span>Scroll</span>
        <ChevronDown className="scroll-chevron h-4 w-4 text-orange" aria-hidden="true" />
      </button>
    </section>
  );
}
