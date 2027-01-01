import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import gsap from 'gsap';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const SCROLL_ORDER = ['hero', 'about', 'experience', 'work', 'skills', 'contact'];

export default function Navbar({ onNavigate, ready = true }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const desktopNavRef = useRef(null);
  const mobileBtnRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const targets = [desktopNavRef.current, mobileBtnRef.current].filter(Boolean);
    if (!targets.length) return undefined;

    if (!ready) {
      gsap.set(targets, { y: -18, opacity: 0 });
      return undefined;
    }

    const tween = gsap.to(targets, {
      y: 0,
      opacity: 1,
      duration: 0.65,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });

    return () => tween.kill();
  }, [ready]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.65);

      let current = 'hero';
      for (const id of SCROLL_ORDER) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Desktop Centered Floating Navigation */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 hidden px-5 pt-5 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-center">
          <nav
            ref={desktopNavRef}
            aria-label="Primary navigation"
            className={`pointer-events-auto flex items-center gap-1 rounded-full border px-3 py-1.5 backdrop-blur-md transition-all duration-300 ${
              scrolled
                ? 'border-sand bg-surface/95 text-ink shadow-[0_10px_28px_rgba(20,17,14,0.08)]'
                : 'border-cream/20 bg-espresso/55 text-cream shadow-[0_10px_30px_rgba(20,17,14,0.24)]'
            }`}
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 focus:outline-none ${
                    scrolled
                      ? isActive
                        ? 'bg-orange-hover text-[#FFFDF8] shadow-sm'
                        : 'text-ink/80 hover:bg-surface-warm hover:text-orange-text'
                      : isActive
                      ? 'bg-orange-hover text-[#FFFDF8] shadow-sm'
                      : 'text-cream/90 hover:bg-cream/10 hover:text-orange-soft'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile Top-Right Sticky Tab Menu Button */}
      <button
        ref={mobileBtnRef}
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
        className="fixed right-0 top-5 z-50 flex h-11 w-11 items-center justify-center rounded-l-2xl rounded-r-none border border-r-0 border-cream/25 bg-orange-hover text-[#FFFDF8] shadow-[0_8px_24px_rgba(31,27,22,0.28)] transition-all duration-200 hover:w-12 hover:bg-orange-text active:scale-95 md:hidden focus:outline-none"
      >
        <span
          className={`transition-transform duration-300 ${
            menuOpen ? 'rotate-90 scale-105' : 'rotate-0 scale-100'
          }`}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </span>
      </button>

      {/* Mobile Animated Backdrop & Menu Panel */}
      <div
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-espresso/35 backdrop-blur-[2px] transition-opacity duration-300 md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <nav
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`fixed right-4 top-[4.5rem] z-50 w-56 origin-top-right rounded-card border border-[#E3D4B8] bg-cream/95 p-2.5 text-[#14110E] shadow-2xl backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          menuOpen
            ? 'pointer-events-auto translate-x-0 translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-x-4 -translate-y-2 scale-95 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-1">
          {NAV_LINKS.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => handleLinkClick(item.id)}
                style={{ transitionDelay: menuOpen ? `${idx * 45}ms` : '0ms' }}
                className={`flex items-center justify-between rounded-btn px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-300 focus:outline-none ${
                  menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-3 opacity-0'
                } ${
                  isActive
                    ? 'bg-orange/15 text-orange'
                    : 'text-[#14110E] hover:bg-offwhite'
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-orange" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
