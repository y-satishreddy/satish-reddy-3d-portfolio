import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Eye,
  FolderGit2,
  Github,
  Globe,
  Search,
} from 'lucide-react';
import TiltCard3D from './TiltCard3D';
import ProjectModal from './ProjectModal';
import { SECTION_COPY } from '../data/portfolioData';
import {
  ARCHIVE_PROJECTS,
  FLAGSHIP_PROJECTS,
  PROJECT_CATEGORIES,
} from '../data/projectsData';
import { soundEngine } from '../utils/soundEngine';

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [archiveQuery, setArchiveQuery] = useState('');

  const copy = SECTION_COPY.projects;

  const filteredFlagship = useMemo(() => {
    if (activeCategory === 'All') return FLAGSHIP_PROJECTS;
    return FLAGSHIP_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const filteredArchive = useMemo(() => {
    const q = archiveQuery.trim().toLowerCase();
    if (!q) return ARCHIVE_PROJECTS;
    return ARCHIVE_PROJECTS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.stack.some((s) => s.toLowerCase().includes(q))
    );
  }, [archiveQuery]);

  return (
    <section
      id="work"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      {/* Header + Filter Controls */}
      <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
            {copy.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#f8fafc] mb-4">
            {copy.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        {/* Category Filter Dock */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2 p-1.5 rounded-2xl glass-panel self-start"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveCategory(category);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-tech font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent)] text-[#05070d] shadow-[0_6px_20px_-6px_var(--glow)]'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Tilt Flagship Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-14">
        {filteredFlagship.map((project) => (
          <TiltCard3D
            key={project.id}
            maxTilt={9}
            depth={16}
            className="reveal-up flex flex-col justify-between p-6"
          >
            {/* Accent Top Hairline */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] opacity-80"
              style={{
                background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
              }}
            />

            <div className="flex flex-col h-full">
              {/* Top Row Badges */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border"
                  style={{
                    color: project.accent,
                    borderColor: `${project.accent}55`,
                    backgroundColor: `${project.accent}16`,
                  }}
                >
                  {project.badge}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {project.year}
                </span>
              </div>

              {/* Title & Tagline */}
              <h3 className="font-display text-xl font-bold text-[#f8fafc] mb-2 group-hover:text-[var(--accent)] transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {project.tagline}
              </p>

              {/* Tech Stack Chips */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.stack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/[0.04] border border-white/10 text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
                {project.stack.length > 5 && (
                  <span className="px-2 py-0.5 rounded-md text-[11px] font-mono text-slate-400">
                    +{project.stack.length - 5}
                  </span>
                )}
              </div>

              {/* Card Action Bar */}
              <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedProject(project);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-tech font-semibold bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 hover:border-[var(--accent)] text-slate-100 transition-all cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[var(--accent)]" />
                  Inspect 3D Blueprint
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      onClick={() => soundEngine.playClick()}
                      className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.12] border border-white/10 text-slate-300 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live website`}
                      onClick={() => soundEngine.playClick()}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-tech font-semibold bg-[var(--accent)]/15 hover:bg-[var(--accent)]/25 border border-[var(--accent)]/40 text-[var(--accent)] transition-all"
                    >
                      Live
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </TiltCard3D>
        ))}
      </div>

      {/* Expandable 2026 Production & Repo Archive */}
      <div className="reveal-up glass-panel rounded-3xl p-6 sm:p-8 border border-white/12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-2xl bg-[var(--accent)]/12 border border-[var(--accent)]/30 text-[var(--accent)]">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#f8fafc]">
                Complete 2026 Shipped Directory &amp; Repositories
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Browse {ARCHIVE_PROJECTS.length} additional live client websites,
                campaign landing pages, and backend repos.
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-expanded={archiveOpen}
            onClick={() => {
              soundEngine.playClick();
              setArchiveOpen((prev) => !prev);
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-tech font-semibold bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-[var(--accent)] text-slate-100 transition-all cursor-pointer shrink-0"
          >
            <span>{archiveOpen ? 'Collapse Directory' : 'Open Full Directory'}</span>
            {archiveOpen ? (
              <ChevronUp className="w-4 h-4 text-[var(--accent)]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[var(--accent)]" />
            )}
          </button>
        </div>

        {archiveOpen && (
          <div className="mt-6 pt-6 border-t border-white/10">
            {/* Search input */}
            <div className="relative max-w-md mb-6">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={archiveQuery}
                onChange={(e) => setArchiveQuery(e.target.value)}
                placeholder="Search by project name, domain, or tech..."
                aria-label="Search shipped projects directory"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {filteredArchive.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playClick()}
                  className="group p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-[var(--accent)]/50 transition-all flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        {item.category}
                      </span>
                      {item.type === 'GitHub Repo' ? (
                        <Github className="w-3.5 h-3.5 text-slate-400 group-hover:text-[var(--accent)]" />
                      ) : (
                        <Globe className="w-3.5 h-3.5 text-slate-400 group-hover:text-[var(--accent)]" />
                      )}
                    </div>
                    <div className="font-tech text-sm font-semibold text-[#f8fafc] group-hover:text-[var(--accent)] transition-colors flex items-center gap-1">
                      <span>{item.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {item.stack.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Case Study Blueprint Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
