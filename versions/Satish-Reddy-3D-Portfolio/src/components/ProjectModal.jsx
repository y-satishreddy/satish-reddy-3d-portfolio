import { useEffect, useRef } from 'react';
import { ExternalLink, Github, Layers, X } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { soundEngine } from '../utils/soundEngine';

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    closeBtnRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          soundEngine.playClick();
          onClose?.();
        }
      }}
    >
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl p-6 sm:p-8 border border-white/20 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto">
        {/* Accent top beam */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-8 right-8 h-[2px] rounded-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${project.accent || 'var(--accent)'}, transparent)`,
          }}
        />

        {/* Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          aria-label="Close project blueprint"
          onClick={() => {
            soundEngine.playClick();
            onClose?.();
          }}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Meta Pills */}
        <div className="flex flex-wrap items-center gap-2.5 pr-12 mb-4">
          <span
            className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider border"
            style={{
              color: project.accent || 'var(--accent)',
              borderColor: `${project.accent || '#22d3ee'}55`,
              backgroundColor: `${project.accent || '#22d3ee'}18`,
            }}
          >
            {project.category}
          </span>
          <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/[0.05] border border-white/10 text-slate-300">
            {project.year}
          </span>
          {project.badge && (
            <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/[0.05] border border-white/10 text-slate-300">
              {project.badge}
            </span>
          )}
        </div>

        {/* Title & Tagline */}
        <h3
          id="project-modal-title"
          className="font-display text-2xl sm:text-3xl font-extrabold text-[#f8fafc] mb-2"
        >
          {project.title}
        </h3>
        <p className="font-tech text-sm sm:text-base text-slate-200 mb-6">
          {project.tagline}
        </p>

        {/* Description */}
        <div className="space-y-5 mb-7">
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-2">
              Project Overview
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
            <h4 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
              <Layers className="w-3.5 h-3.5" />
              System &amp; Technical Architecture
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              {project.architecture}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-2.5">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.05] border border-white/12 text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
          {project.liveUrl && (
            <MagneticButton
              variant="primary"
              size="md"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={ExternalLink}
            >
              Visit Live Deployment
            </MagneticButton>
          )}
          {project.githubUrl && (
            <MagneticButton
              variant="glass"
              size="md"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={Github}
              iconPosition="left"
            >
              Inspect Source on GitHub
            </MagneticButton>
          )}
        </div>
      </div>
    </div>
  );
}
