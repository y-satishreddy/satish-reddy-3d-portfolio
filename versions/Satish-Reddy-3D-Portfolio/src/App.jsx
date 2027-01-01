import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Preloader3D from './components/Preloader3D';
import CustomCursor from './components/CustomCursor';
import WebGLCanvas from './components/WebGLCanvas';
import Navbar, { NAV_SECTIONS, SHAPE_MODES } from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { MOOD_PALETTES } from './data/portfolioData';
import { soundEngine } from './utils/soundEngine';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeMood, setActiveMood] = useState(MOOD_PALETTES[0]);
  const [shapeMode, setShapeMode] = useState(SHAPE_MODES[0].id);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [hovered3D, setHovered3D] = useState(null);

  const lenisRef = useRef(null);
  const sceneRef = useRef(null);
  const mainRef = useRef(null);

  // Initialize Lenis smooth scroll + GSAP ScrollTrigger telemetry
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let lenis = null;
    let rafUpdate = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);
      rafUpdate = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(rafUpdate);
      gsap.ticker.lagSmoothing(0);
    }

    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(ratio);
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    // Section scroll-spy
    const sectionEls = NAV_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    sectionEls.forEach((el) => observer.observe(el));

    // GSAP scroll reveal choreography
    const ctx = gsap.context(() => {
      if (prefersReduced) return;
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, mainRef);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      observer.disconnect();
      ctx.revert();
      if (rafUpdate) {
        gsap.ticker.remove(rafUpdate);
      }
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);

    if (lenisRef.current) {
      if (sectionId === 'home') {
        lenisRef.current.scrollTo(0);
      } else if (target) {
        lenisRef.current.scrollTo(target, { offset: -24 });
      }
      return;
    }

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCycleShape = useCallback(() => {
    setShapeMode((prev) => {
      const idx = SHAPE_MODES.findIndex((m) => m.id === prev);
      const next = SHAPE_MODES[(idx + 1) % SHAPE_MODES.length];
      return next.id;
    });
  }, []);

  const handleTriggerBurst = useCallback(() => {
    sceneRef.current?.triggerShockwave(0, 0, 1.25);
  }, []);

  const handleAudioToggle = useCallback(() => {
    const next = soundEngine.toggle();
    setAudioEnabled(next);
  }, []);

  return (
    <div
      ref={mainRef}
      className="relative min-h-screen bg-[#05070d] text-[#f8fafc] selection:bg-[var(--accent)] selection:text-[#05070d]"
    >
      {/* Kinetic 3D Intro Curtain */}
      {!preloaderDone && (
        <Preloader3D onComplete={() => setPreloaderDone(true)} />
      )}

      {/* Magnetic Dual-Ring Desktop Cursor */}
      <CustomCursor />

      {/* Fixed Fullscreen Interactive 3D WebGL World */}
      <WebGLCanvas
        scrollProgress={scrollProgress}
        mode={shapeMode}
        mood={activeMood}
        onHoverChange={setHovered3D}
        onObjectInteract={(info) => {
          if (info?.type === 'core') {
            handleCycleShape();
          }
        }}
        onSceneReady={(scene) => {
          sceneRef.current = scene;
        }}
      />

      {/* Subtle Spatial Vignette & Noise Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] noise-overlay opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 35%, rgba(5, 7, 13, 0.72) 100%)',
        }}
      />

      {/* Floating Glass Dock Navbar */}
      <Navbar
        activeSection={activeSection}
        activeMood={activeMood}
        shapeMode={shapeMode}
        audioEnabled={audioEnabled}
        onNavigate={handleNavigate}
        onMoodChange={(mood) => setActiveMood(mood)}
        onShapeChange={(modeId) => setShapeMode(modeId)}
        onAudioToggle={handleAudioToggle}
      />

      {/* Desktop Vertical Scroll Telemetry Rail */}
      <aside
        aria-label="Scroll progress indicator"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] tracking-widest text-slate-400">
          {String(Math.round(scrollProgress * 100)).padStart(2, '0')}%
        </span>
        <div className="w-[2px] h-28 rounded-full bg-white/10 overflow-hidden">
          <div
            className="w-full rounded-full transition-all duration-150"
            style={{
              height: `${Math.max(8, scrollProgress * 100)}%`,
              background:
                'linear-gradient(180deg, var(--accent), var(--accent-2))',
            }}
          />
        </div>
        <div className="flex flex-col gap-2">
          {NAV_SECTIONS.map((sec) => {
            const active = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                aria-label={`Jump to ${sec.label}`}
                onClick={() => {
                  soundEngine.playClick();
                  handleNavigate(sec.id);
                }}
                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                  active
                    ? 'scale-125 bg-[var(--accent)] shadow-[0_0_10px_var(--glow)]'
                    : 'bg-white/25 hover:bg-white/60'
                }`}
              />
            );
          })}
        </div>
      </aside>

      {/* Main Content Chapters */}
      <main className="relative z-10">
        <HeroSection
          shapeMode={shapeMode}
          onCycleShape={handleCycleShape}
          onTriggerBurst={handleTriggerBurst}
          hovered3D={hovered3D}
          onNavigate={handleNavigate}
        />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection accentColor={activeMood.accentHex} />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
