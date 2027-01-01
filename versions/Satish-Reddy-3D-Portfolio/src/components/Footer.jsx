import { ArrowUp } from 'lucide-react';
import BrandLogo from './BrandLogo';
import MagneticButton from './MagneticButton';
import { PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    soundEngine.playPortal();
    if (onNavigate) {
      onNavigate('home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#04060b]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <BrandLogo size="sm" showWordmark />
          <span className="hidden sm:inline text-slate-700">|</span>
          <p className="font-mono text-xs text-slate-400">
            Crafted in Three.js, GSAP, Lenis &amp; React 19 · {PROFILE.location.current}
          </p>
        </div>

        <MagneticButton
          variant="glass"
          size="sm"
          icon={ArrowUp}
          onClick={scrollToTop}
        >
          Back to Orbit
        </MagneticButton>
      </div>
    </footer>
  );
}
