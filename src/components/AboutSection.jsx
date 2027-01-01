import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_CONTENT } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });

      tl.from('.about-eyebrow-line', {
        scaleX: 0,
        duration: 0.6,
        ease: 'power3.inOut',
        clearProps: 'transform',
      })
        .from(
          '.about-eyebrow-text',
          {
            opacity: 0,
            x: -14,
            duration: 0.5,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          '-=0.3'
        )
        .from(
          '.about-title-word',
          {
            yPercent: 120,
            rotateX: -28,
            opacity: 0,
            duration: 0.85,
            stagger: 0.09,
            ease: 'power4.out',
            transformPerspective: 800,
            clearProps: 'transform,opacity',
          },
          '-=0.28'
        )
        .from(
          '.about-growing-underline',
          {
            scaleX: 0,
            duration: 0.65,
            ease: 'power3.inOut',
            clearProps: 'transform',
          },
          '-=0.35'
        )
        .from(
          '.about-paragraphs-rail',
          {
            scaleY: 0,
            duration: 0.85,
            ease: 'power2.inOut',
            clearProps: 'transform',
          },
          '-=0.45'
        )
        .from(
          '.about-story-row',
          {
            opacity: 0,
            y: 24,
            filter: 'blur(5px)',
            duration: 0.78,
            stagger: 0.15,
            ease: 'power3.out',
            clearProps: 'transform,opacity,filter',
          },
          '-=0.7'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 text-[#14110E] sm:py-28"
    >
      {/* Subtle warm radial backdrop accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 z-0 h-96 w-96 rounded-full bg-orange/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div data-exclude-pixels="true" className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="about-eyebrow-line h-[2px] w-10 origin-left bg-orange"
            />
            <span className="about-eyebrow-text text-xs font-semibold uppercase tracking-[0.22em] text-orange-text">
              About Me
            </span>
          </div>

          <h2
            className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-[#14110E] sm:text-4xl lg:text-[2.75rem]"
            style={{ perspective: '800px' }}
          >
            <span className="inline-block overflow-hidden pb-1 align-bottom">
              <span className="about-title-word inline-block">Curious,</span>
            </span>{' '}
            <span className="inline-block overflow-hidden pb-1 align-bottom">
              <span className="about-title-word inline-block">creative,</span>
            </span>{' '}
            <span className="inline-block overflow-hidden pb-1 align-bottom">
              <span className="about-title-word inline-block">and</span>
            </span>{' '}
            <span className="inline-block overflow-hidden pb-1 align-bottom">
              <span className="about-title-word inline-block">always</span>
            </span>{' '}
            <span className="relative inline-block overflow-hidden pb-1.5 align-bottom">
              <span className="about-title-word inline-block text-orange-hover">growing.</span>
              <span
                aria-hidden="true"
                className="about-growing-underline absolute bottom-0.5 left-0 h-[3px] w-full origin-left rounded-full bg-orange/55"
              />
            </span>
          </h2>

          <div className="relative mt-8 pl-5 sm:pl-6">
            <div
              aria-hidden="true"
              className="about-paragraphs-rail absolute bottom-1.5 left-0 top-1.5 w-[2px] origin-top rounded-full bg-gradient-to-b from-orange via-orange/45 to-transparent"
            />

            <div className="space-y-5">
              {ABOUT_CONTENT.chapters.map((chapter) => (
                <p
                  key={chapter.index}
                  className="about-story-row text-base leading-[1.82] text-[#14110E]/90 transition-colors duration-300 hover:text-[#14110E] sm:text-[17px]"
                >
                  {chapter.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
