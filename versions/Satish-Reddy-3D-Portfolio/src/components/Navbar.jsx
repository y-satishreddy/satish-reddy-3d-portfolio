import { useEffect, useRef, useState } from 'react';
import {
  Grid3x3,
  Hexagon,
  Menu,
  Orbit,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { MOOD_PALETTES } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export const NAV_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const SHAPE_MODES = [
  { id: 'prism', label: 'Prism', Icon: Hexagon },
  { id: 'lattice', label: 'Lattice', Icon: Grid3x3 },
  { id: 'orbital', label: 'Orbital', Icon: Orbit },
  { id: 'nebula', label: 'Nebula', Icon: Sparkles },
];

function applyMoodCssVars(mood) {
  if (typeof document === 'undefined' || !mood) return;
  const root = document.documentElement;
  root.style.setProperty('--accent', mood.accentHex || mood.accent || '#00F0FF');
  root.style.setProperty(
    '--accent-2',
    mood.secondaryHex || mood.accent2 || '#6366F1'
  );
  root.style.setProperty(
    '--accent-3',
    mood.tertiaryHex || mood.accent3 || '#38BDF8'
  );
  root.style.setProperty(
    '--glow',
    mood.glowRgba || mood.glow || 'rgba(0, 240, 255, 0.34)'
  );
}

/**
 * Floating glassmorphic top dock with BrandLogo, section links,
 * 3D mood swatches, 3D shape mode toggle, audio synth toggle,
 * and responsive mobile menu drawer.
 */
export default function Navbar({
  activeSection: controlledSection,
  activeMood: controlledMood,
  shapeMode: controlledShape,
  audioEnabled: controlledAudio,
  onNavigate,
  onMoodChange,
  onShapeChange,
  onAudioToggle,
}) {
  const [internalSection, setInternalSection] = useState('home');
  const [internalMoodId, setInternalMoodId] = useState(MOOD_PALETTES[0].id);
  const [internalShape, setInternalShape] = useState(SHAPE_MODES[0].id);
  const [internalAudio, setInternalAudio] = useState(() =>
    soundEngine.isEnabled()
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuButtonRef = useRef(null);

  const activeSection = controlledSection ?? internalSection;
  const currentMoodId =
    typeof controlledMood === 'string'
      ? controlledMood
      : controlledMood?.id ?? internalMoodId;
  const currentShape = String(controlledShape ?? internalShape).toLowerCase();
  const isAudioOn = controlledAudio ?? internalAudio;

  // Sync CSS custom properties whenever active mood changes
  useEffect(() => {
    const preset =
      MOOD_PALETTES.find((m) => m.id === currentMoodId) || MOOD_PALETTES[0];
    applyMoodCssVars(preset);
  }, [currentMoodId]);

  // Automatic scroll-spy fallback when activeSection isn't controlled externally
  useEffect(() => {
    if (controlledSection !== undefined || typeof window === 'undefined') {
      return undefined;
    }

    const elements = NAV_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setInternalSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [controlledSection]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleSectionClick = (event, sectionId) => {
    event.preventDefault();
    soundEngine.playClick();
    setInternalSection(sectionId);
    setMobileOpen(false);

    if (onNavigate) {
      onNavigate(sectionId);
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleMoodSelect = (preset) => {
    soundEngine.playClick();
    setInternalMoodId(preset.id);
    applyMoodCssVars(preset);
    onMoodChange?.(preset);
  };

  const handleCycleShape = () => {
    soundEngine.playClick();
    const idx = SHAPE_MODES.findIndex((s) => s.id === currentShape);
    const next = SHAPE_MODES[(idx + 1) % SHAPE_MODES.length];
    setInternalShape(next.id);
    onShapeChange?.(next.id);
  };

  const handleSelectShape = (shapeId) => {
    soundEngine.playClick();
    setInternalShape(shapeId);
    onShapeChange?.(shapeId);
  };

  const handleAudioClick = () => {
    if (onAudioToggle) {
      const next = !isAudioOn;
      setInternalAudio(next);
      onAudioToggle(next);
      return;
    }
    const nextState = soundEngine.toggle();
    setInternalAudio(nextState);
  };

  const activeShapeMeta =
    SHAPE_MODES.find((s) => s.id === currentShape) || SHAPE_MODES[0];
  const ActiveShapeIcon = activeShapeMeta.Icon;

  return (
    <>
      <header className="fixed top-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2">
        <nav
          aria-label="Primary navigation"
          className="glass-panel flex items-center justify-between gap-2 rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5"
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleSectionClick(e, 'home')}
            aria-label="Satish Reddy — Back to Home"
            data-cursor="interactive"
            className="shrink-0 rounded-xl px-1 py-0.5 transition-opacity hover:opacity-95"
          >
            <BrandLogo
              size="sm"
              showWordmark
              wordmarkClassName="hidden sm:flex"
            />
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-1 rounded-xl border border-white/[0.06] bg-white/[0.02] p-1">
            {NAV_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(e) => handleSectionClick(e, section.id)}
                    aria-current={isActive ? 'page' : undefined}
                    data-cursor="interactive"
                    className={`relative block rounded-lg px-3 py-1.5 font-tech text-xs font-medium tracking-wide transition-all duration-200 ${
                      isActive
                        ? 'bg-white/10 text-[#f8fafc] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]'
                        : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <span>{section.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute right-2.5 bottom-0.5 left-2.5 h-[2px] rounded-full"
                        style={{
                          background:
                            'linear-gradient(90deg, var(--accent), var(--accent-2))',
                          boxShadow: '0 0 8px var(--glow)',
                        }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Spatial Controls */}
          <div className="flex items-center gap-2">
            {/* 3D Mood Swatches (Desktop & Tablet) */}
            <div
              role="group"
              aria-label="3D Mood Swatches"
              className="hidden sm:flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-2 py-1.5"
            >
              {MOOD_PALETTES.map((preset) => {
                const selected = preset.id === currentMoodId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleMoodSelect(preset)}
                    aria-label={`Switch mood to ${preset.label}`}
                    aria-pressed={selected}
                    title={`${preset.label} — ${preset.tagline}`}
                    data-cursor="interactive"
                    className={`h-4 w-4 rounded-full transition-transform duration-200 ${
                      selected
                        ? 'scale-115 ring-2 ring-white ring-offset-2 ring-offset-[#080d1a]'
                        : 'opacity-75 hover:scale-110 hover:opacity-100'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${preset.accentHex}, ${preset.secondaryHex})`,
                      boxShadow: selected ? `0 0 12px ${preset.glowRgba}` : 'none',
                    }}
                  />
                );
              })}
            </div>

            {/* 3D Shape Mode Quick Toggle */}
            <button
              type="button"
              onClick={handleCycleShape}
              aria-label={`3D shape mode: ${activeShapeMeta.label}. Click to cycle`}
              title={`3D Shape Mode: ${activeShapeMeta.label}`}
              data-cursor="interactive"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-200 transition-all duration-200 hover:border-[var(--accent)] hover:bg-white/[0.08] hover:text-white"
            >
              <ActiveShapeIcon
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[var(--accent)]"
              />
              <span className="hidden md:inline">{activeShapeMeta.label}</span>
            </button>

            {/* Audio Synth Toggle */}
            <button
              type="button"
              onClick={handleAudioClick}
              aria-pressed={isAudioOn}
              aria-label={
                isAudioOn ? 'Mute ambient audio synth' : 'Enable ambient audio synth'
              }
              title={isAudioOn ? 'Audio Synth: On' : 'Audio Synth: Off'}
              data-cursor="interactive"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border transition-all duration-200 ${
                isAudioOn
                  ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)] shadow-[0_0_16px_-4px_var(--glow)]'
                  : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {isAudioOn ? (
                <Volume2 aria-hidden="true" className="h-4 w-4" />
              ) : (
                <VolumeX aria-hidden="true" className="h-4 w-4" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              data-cursor="interactive"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:border-[var(--accent)] hover:text-white lg:hidden"
            >
              {mobileOpen ? (
                <X aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Menu aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-label="Mobile navigation"
            className="glass-panel mt-2.5 rounded-2xl p-4 lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {NAV_SECTIONS.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={(e) => handleSectionClick(e, section.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between rounded-xl px-3 py-2.5 font-tech text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-[var(--accent)]/50 bg-[var(--accent)]/12 text-white'
                          : 'border border-white/5 bg-white/[0.02] text-slate-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <span>{section.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-3">
              {/* Mobile Mood Swatches */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  Mood Palette
                </span>
                <div className="flex items-center gap-2">
                  {MOOD_PALETTES.map((preset) => {
                    const selected = preset.id === currentMoodId;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleMoodSelect(preset)}
                        aria-label={`Switch mood to ${preset.label}`}
                        aria-pressed={selected}
                        className={`h-5 w-5 rounded-full transition-transform ${
                          selected
                            ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#080d1a]'
                            : 'opacity-80 hover:opacity-100'
                        }`}
                        style={{
                          background: `linear-gradient(135deg, ${preset.accentHex}, ${preset.secondaryHex})`,
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Mobile 3D Shape Mode Selector */}
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  3D Shape Mode
                </span>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {SHAPE_MODES.map(({ id, label, Icon }) => {
                    const selected = id === currentShape;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleSelectShape(id)}
                        aria-pressed={selected}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 font-mono text-xs transition-colors ${
                          selected
                            ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-white'
                            : 'border-white/10 bg-white/[0.03] text-slate-300 hover:text-white'
                        }`}
                      >
                        <Icon
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-[var(--accent)]"
                        />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Backdrop for mobile drawer */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/55 backdrop-blur-[2px] lg:hidden"
        />
      )}
    </>
  );
}
