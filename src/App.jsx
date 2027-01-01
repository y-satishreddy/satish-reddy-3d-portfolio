import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import InteractiveCubeGrid from './components/InteractiveCubeGrid';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  const lenisRef = useRef(null);
  const progressBarRef = useRef(null);
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1.05,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const progressEl = progressBarRef.current;
    let progressTween;
    if (progressEl) {
      progressTween = gsap.fromTo(
        progressEl,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.15,
          },
        }
      );
    }

    return () => {
      progressTween?.kill();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!preloaderDone) {
      document.documentElement.style.overflow = 'hidden';
      lenisRef.current?.stop();
    } else {
      document.documentElement.style.overflow = '';
      lenisRef.current?.start();
      ScrollTrigger.refresh();
    }

    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [preloaderDone]);

  const handleNavigate = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'hero' ? 0 : -76 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-cream text-[#14110E]">
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#ED7C32] to-[#F4A066] transition-opacity duration-300 ${
          preloaderDone ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transform: 'scaleX(0)' }}
      />

      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <Navbar onNavigate={handleNavigate} ready={preloaderDone} />
      <main>
        <HeroSection onNavigate={handleNavigate} ready={preloaderDone} />
        <div
          data-cube-grid-scope="true"
          className="relative overflow-hidden border-t border-[#E3D4B8] bg-cream text-[#14110E]"
        >
          <InteractiveCubeGrid />
          <AboutSection />
          <ExperienceSection />
        </div>
        <ProjectsSection />
        <SkillsSection />
      </main>
      <ContactSection onNavigate={handleNavigate} />
    </div>
  );
}
