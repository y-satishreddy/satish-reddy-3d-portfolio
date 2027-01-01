import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  ArrowUpRight,
  Cpu,
  Github,
  Layers,
  MousePointerClick,
  Sparkles,
  Zap,
} from 'lucide-react';
import MagneticButton from './MagneticButton';
import TiltCard3D from './TiltCard3D';
import { HERO_STATS, PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

const MODE_LABELS = {
  prism: 'Iridescent Prism',
  lattice: 'Voxel Lattice',
  orbital: 'Orbital Torus',
  nebula: 'Harmonic Nebula',
};

export default function HeroSection({
  shapeMode = 'prism',
  onCycleShape,
  onTriggerBurst,
  hovered3D,
  onNavigate,
}) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return undefined;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        delay: 0.15,
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id) => {
    if (onNavigate) {
      onNavigate(id);
      return;
    }
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative z-10 min-h-screen flex flex-col justify-center pt-28 pb-16 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Status / Eyebrow Pill */}
          <div className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <span
                className="relative inline-flex rounded-full h-2.5 w-2.5"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </span>
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-slate-200">
              {PROFILE.eyebrow}
            </span>
          </div>

          {/* Display Name & Kinetic Headline */}
          <h1 className="hero-stagger font-display text-4xl sm:text-6xl xl:text-[4.25rem] font-extrabold leading-[1.03] tracking-tight text-[#f8fafc] mb-5">
            <span className="block text-slate-300 text-lg sm:text-xl font-tech font-medium tracking-[0.18em] uppercase mb-3">
              {PROFILE.fullName} · {PROFILE.location.current}
            </span>
            Engineering{' '}
            <span className="text-gradient-prism">resilient Java</span>{' '}
            systems &amp; sculptural{' '}
            <span className="text-gradient-prism">3D web</span> worlds.
          </h1>

          {/* Subheadline */}
          <p className="hero-stagger text-base sm:text-lg text-slate-300/90 max-w-2xl leading-relaxed mb-8">
            {PROFILE.subheadline}
          </p>

          {/* Magnetic 3D CTA Row */}
          <div className="hero-stagger flex flex-wrap items-center gap-4 mb-10">
            <MagneticButton
              variant="primary"
              size="lg"
              icon={ArrowUpRight}
              onClick={() => {
                soundEngine.playClick();
                scrollTo('work');
              }}
            >
              Explore 3D Work
            </MagneticButton>

            <MagneticButton
              variant="glass"
              size="lg"
              icon={Sparkles}
              onClick={() => {
                soundEngine.playClick();
                scrollTo('contact');
              }}
            >
              Initiate Dialogue
            </MagneticButton>

            <MagneticButton
              variant="ghost"
              size="lg"
              href={PROFILE.socialLinks[0].url}
              target="_blank"
              rel="noopener noreferrer"
              icon={Github}
              iconPosition="left"
            >
              GitHub
            </MagneticButton>
          </div>

          {/* Verified Telemetry Stats Strip */}
          <div className="hero-stagger grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full">
            {HERO_STATS.map((stat) => (
              <TiltCard3D
                key={stat.id}
                maxTilt={8}
                depth={10}
                className="p-4 bg-white/[0.025]"
              >
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-gradient-prism tabular-nums">
                  {stat.value}
                </div>
                <div className="font-tech text-xs font-semibold text-slate-100 mt-1">
                  {stat.label}
                </div>
                <div className="text-[11px] text-slate-400 mt-1 leading-snug line-clamp-2">
                  {stat.detail}
                </div>
              </TiltCard3D>
            ))}
          </div>
        </div>

        {/* Right Breathing Space for 3D Core + Interactive Spatial HUD Card */}
        <div className="lg:col-span-5 flex flex-col items-stretch lg:items-end justify-end min-h-[260px] lg:min-h-[460px]">
          <TiltCard3D
            maxTilt={7}
            depth={14}
            className="hero-stagger w-full max-w-sm p-5 border border-white/15"
          >
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[var(--accent)]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300">
                  Live WebGL Core
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/[0.06] border border-white/10 text-[var(--accent)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                60 FPS
              </span>
            </div>

            <p className="font-tech text-sm text-slate-200 font-medium mb-1">
              Active Geometry:{' '}
              <span className="text-[var(--accent)]">
                {MODE_LABELS[shapeMode] || 'Iridescent Prism'}
              </span>
            </p>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              {hovered3D
                ? `Target locked: ${hovered3D.name || hovered3D.type} — click to emit a kinetic burst.`
                : 'Move pointer to bend shader fields, click anywhere in open space for a 3D shockwave, or morph the core below.'}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playPortal();
                  onCycleShape?.();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-tech font-semibold bg-white/[0.07] hover:bg-white/[0.13] border border-white/15 hover:border-[var(--accent)] text-slate-100 transition-all cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-[var(--accent)]" />
                Morph 3D Shape
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playBurst();
                  onTriggerBurst?.();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-tech font-semibold bg-[var(--accent)]/15 hover:bg-[var(--accent)]/25 border border-[var(--accent)]/40 text-[var(--accent)] transition-all cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" />
                Pulse
              </button>
            </div>

            <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] font-mono text-slate-400">
              <MousePointerClick className="w-3.5 h-3.5 text-[var(--accent-3)] shrink-0" />
              <span>Scroll to pilot camera across 6 spatial chapters</span>
            </div>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}
