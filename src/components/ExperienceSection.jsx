import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Layers,
  MapPin,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TiltCard from './TiltCard';
import { EXPERIENCE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pinnedTech, setPinnedTech] = useState('');

  const activeRole = EXPERIENCE[activeIndex];

  useEffect(() => {
    setPinnedTech('');
  }, [activeIndex]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set('.exp-enter', { y: 20, opacity: 0 });
      ScrollTrigger.batch('.exp-enter', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            overwrite: true,
            clearProps: 'transform,opacity',
          }),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Smooth stage animation on role switch
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-stage-anim',
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.38,
          stagger: 0.03,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, panelRef);

    return () => ctx.revert();
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? EXPERIENCE.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === EXPERIENCE.length - 1 ? 0 : prev + 1));
  };

  const doesHighlightMatch = (point, tech) => {
    if (!tech) return false;
    const text = point.toLowerCase();
    const key = tech.toLowerCase().trim();
    if (key === 'rest apis') return /\brest(ful)?\s+apis?\b/.test(text);
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`).test(text);
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative pb-16 pt-0 text-[#14110E] sm:pb-20"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Header */}
        <div className="exp-enter flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div data-exclude-pixels="true">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-text">
              Career Track
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Professional <span className="text-orange-hover">Experience</span>
            </h2>
          </div>

          <div
            data-exclude-pixels="true"
            className="inline-flex items-center gap-2 self-start rounded-full border border-sand bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink shadow-sm sm:self-auto"
          >
            <span className="h-2 w-2 rounded-full bg-orange" aria-hidden="true" />
            <span>July 2023 – Present · 3+ Years</span>
          </div>
        </div>

        {/* Compact Interactive 3-Card Company Selector */}
        <div
          role="tablist"
          aria-label="Companies worked at"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              handleNext();
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              handlePrev();
            }
          }}
          className="exp-enter mt-7 grid grid-cols-1 gap-3 md:grid-cols-3"
        >
          {EXPERIENCE.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <TiltCard
                key={item.id}
                maxTilt={4}
                scale={1.012}
                className="rounded-card"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex h-full w-full flex-col justify-between rounded-card border px-4 py-3.5 text-left transition-all duration-200 focus:outline-none ${
                    isActive
                      ? 'border-orange-hover bg-gradient-to-br from-[#E86A1F] to-[#C95210] text-[#FFFDF8] shadow-[0_14px_30px_rgba(201,82,16,0.24)]'
                      : 'border-sand bg-surface text-ink shadow-sm hover:border-orange hover:bg-surface-warm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        isActive ? 'text-cream' : 'text-orange-text'
                      }`}
                    >
                      {item.index}
                    </span>

                    {item.current ? (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          isActive
                            ? 'bg-[#FFFDF8] text-orange-text'
                            : 'bg-orange/15 text-orange-text'
                        }`}
                      >
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
                        Current
                      </span>
                    ) : (
                      <span
                        className={`text-[11px] font-medium ${
                          isActive ? 'text-cream/90' : 'text-ink-muted'
                        }`}
                      >
                        {item.period}
                      </span>
                    )}
                  </div>

                  <div className="mt-2">
                    <h3
                      className={`font-display text-base font-bold tracking-tight sm:text-[17px] ${
                        isActive ? 'text-[#FFFDF8]' : 'text-ink'
                      }`}
                    >
                      {item.company}
                    </h3>
                    <p
                      className={`mt-0.5 text-xs font-semibold ${
                        isActive ? 'text-cream' : 'text-orange-text'
                      }`}
                    >
                      {item.role}
                    </p>
                    {item.current && (
                      <p
                        className={`mt-1 text-[11px] font-medium ${
                          isActive ? 'text-cream/90' : 'text-ink-muted'
                        }`}
                      >
                        {item.period}
                      </p>
                    )}
                  </div>
                </button>
              </TiltCard>
            );
          })}
        </div>

        {/* Compact Interactive Split Detail Stage */}
        <div
          ref={panelRef}
          role="tabpanel"
          className="exp-enter mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          {/* Left Warm Orange Summary Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-frame border border-orange/40 bg-gradient-to-br from-[#E86A1F] via-[#D95D16] to-[#C95210] p-5 text-[#FFFDF8] shadow-[0_18px_40px_rgba(201,82,16,0.2)] sm:p-6">
              <div>
                <div className="exp-stage-anim flex flex-wrap items-center justify-between gap-2 text-xs text-cream/90">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeRole.period}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeRole.location}
                  </span>
                </div>

                <h3 className="exp-stage-anim mt-3.5 font-display text-xl font-extrabold tracking-tight text-cream sm:text-2xl">
                  {activeRole.company}
                </h3>

                <p className="exp-stage-anim mt-1 inline-flex items-center gap-2 text-sm font-semibold text-cream/95">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeRole.role}</span>
                </p>

                {activeRole.project && (
                  <div className="exp-stage-anim mt-4 rounded-card border border-cream/25 bg-cream/15 px-3.5 py-2.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/85">
                      <Layers className="h-3 w-3" aria-hidden="true" />
                      <span>Featured Project</span>
                    </div>
                    <p className="mt-0.5 font-display text-sm font-bold text-cream">
                      {activeRole.project}
                    </p>
                  </div>
                )}

                <div className="exp-stage-anim mt-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/80">
                      Filter by Technology
                    </p>
                    {pinnedTech && (
                      <button
                        type="button"
                        onClick={() => setPinnedTech('')}
                        className="text-[11px] font-semibold text-cream underline underline-offset-2 hover:text-white"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeRole.stack.map((tech) => {
                      const isTechActive = pinnedTech === tech;
                      return (
                        <button
                          key={tech}
                          type="button"
                          aria-pressed={isTechActive}
                          onClick={() =>
                            setPinnedTech((prev) => (prev === tech ? '' : tech))
                          }
                          className={`rounded-tag border px-2.5 py-1 text-xs font-semibold transition-all duration-200 focus:outline-none ${
                            isTechActive
                              ? 'scale-105 border-cream bg-cream text-[#C45213] shadow-sm'
                              : 'border-cream/30 bg-cream/15 text-cream hover:bg-cream hover:text-[#C45213]'
                          }`}
                        >
                          {tech}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Compact Role Stepper Footer */}
              <div className="mt-5 flex items-center justify-between border-t border-cream/25 pt-4">
                <span className="font-mono text-xs text-cream/85">
                  Role {activeRole.index} / 0{EXPERIENCE.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous role"
                    className="flex h-8 w-8 items-center justify-center rounded-btn border border-cream/30 bg-cream/15 text-cream transition-colors duration-200 hover:bg-cream hover:text-[#C45213] focus:outline-none"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next role"
                    className="flex h-8 w-8 items-center justify-center rounded-btn border border-cream/30 bg-cream/15 text-cream transition-colors duration-200 hover:bg-cream hover:text-[#C45213] focus:outline-none"
                  >
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Compact Responsibilities Card */}
          <div className="rounded-frame border border-sand bg-surface p-5 shadow-[0_12px_30px_rgba(20,17,14,0.05)] sm:p-6 lg:col-span-7">
            <div className="exp-stage-anim border-b border-sand/80 pb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Key Responsibilities &amp; Contributions
              </span>
            </div>

            <ul className="mt-3 space-y-1.5">
              {activeRole.highlights.map((point) => {
                const isMatch = doesHighlightMatch(point, pinnedTech);
                const dimmed = Boolean(pinnedTech) && !isMatch;
                return (
                  <li
                    key={point}
                    className={`exp-stage-anim flex items-start gap-3 rounded-btn border px-3 py-2 transition-opacity duration-200 ${
                      isMatch
                        ? 'border-orange/45 bg-[#FFF3DF]'
                        : dimmed
                        ? 'border-transparent opacity-45'
                        : 'border-transparent'
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isMatch ? 'text-[#C85614]' : 'text-orange'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-snug text-[#14110E]/90 sm:text-[14.5px]">
                      {point}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
