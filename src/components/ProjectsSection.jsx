import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Globe,
  Layers,
  PanelTop,
  Server,
  Sparkles,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECT_TABS, PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const TAB_ICONS = {
  backend: Server,
  websites: Globe,
  'web-apps': Layers,
  'landing-pages': PanelTop,
  ai: Sparkles,
};

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const hasMountedTabRef = useRef(false);
  const [activeTab, setActiveTab] = useState(PROJECT_TABS[0].id);

  const visibleProjects = useMemo(
    () => PROJECTS.filter((p) => p.category === activeTab),
    [activeTab]
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.work-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });

      gsap.set('.project-card-item', { y: 24, opacity: 0 });
      ScrollTrigger.batch('.project-card-item', {
        start: 'top 92%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: 'power3.out',
            overwrite: true,
            clearProps: 'transform,opacity',
          }),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!hasMountedTabRef.current) {
      hasMountedTabRef.current = true;
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      '.project-card-item',
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.36,
        stagger: 0.035,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
    ScrollTrigger.refresh();
  }, [activeTab]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#14110E] py-20 text-cream sm:py-24"
    >
      {/* Lightweight radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(237,124,50,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="work-reveal flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-10 bg-orange" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
              Portfolio
            </span>
          </div>
          <h2 className="work-reveal mt-2.5 font-display text-3xl font-extrabold tracking-tight text-cream sm:text-4xl">
            Selected <span className="text-orange">Projects</span>
          </h2>
          <p className="work-reveal mt-2.5 text-sm leading-relaxed text-cream/80 sm:text-base">
            Backend architectures, AI workflows, web applications, responsive websites, and focused
            landing pages built across 30+ live deliveries.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          onKeyDown={(e) => {
            const idx = PROJECT_TABS.findIndex((t) => t.id === activeTab);
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              setActiveTab(PROJECT_TABS[(idx + 1) % PROJECT_TABS.length].id);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              setActiveTab(
                PROJECT_TABS[(idx - 1 + PROJECT_TABS.length) % PROJECT_TABS.length].id
              );
            }
          }}
          className="work-reveal mt-8 flex flex-wrap gap-2.5"
        >
          {PROJECT_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const count = PROJECTS.filter((p) => p.category === tab.id).length;
            const Icon = TAB_ICONS[tab.id] || Layers;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 focus:outline-none ${
                  isActive
                    ? 'bg-orange-hover text-[#FFFDF8] shadow-[0_10px_24px_rgba(201,82,16,0.34)]'
                    : 'border border-cream/15 bg-espresso text-cream/85 hover:border-orange/60 hover:bg-espresso-light hover:text-cream'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 transition-colors ${
                    isActive ? 'text-[#FFFDF8]' : 'text-orange-soft group-hover:text-orange'
                  }`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                {count > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      isActive ? 'bg-cream/20 text-[#FFFDF8]' : 'bg-cream/10 text-cream/75'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Project Grid or AI Showcase Empty State */}
        {visibleProjects.length > 0 ? (
          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, idx) => {
              const rotateClass =
                idx % 2 === 0 ? 'hover:-rotate-[1.25deg]' : 'hover:rotate-[1.25deg]';
              const CardIcon = TAB_ICONS[project.category] || Server;
              const imgSrc = project.image
                ? project.image.startsWith('/')
                  ? `${import.meta.env.BASE_URL}${project.image.slice(1)}`
                  : project.image
                : null;

              const previewMedia = imgSrc ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-card border border-sand bg-offwhite">
                  <img
                    src={imgSrc}
                    alt={`${project.title} preview`}
                    loading={activeTab === PROJECT_TABS[0].id ? 'eager' : 'lazy'}
                    decoding="async"
                    className="project-card-img h-full w-full object-cover object-top will-change-transform transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                  {project.live && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-end bg-gradient-to-t from-[#14110E]/65 via-[#14110E]/15 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 text-[11px] font-semibold text-ink shadow-sm">
                        <span>Live Preview</span>
                        <ArrowUpRight className="h-3 w-3 text-orange-text" aria-hidden="true" />
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-card border border-espresso-border bg-espresso p-4 text-cream"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,241,214,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,241,214,0.04) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-btn border border-orange/25 bg-orange/15 text-orange">
                      <CardIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-cream/15 bg-espresso-light/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-cream/75">
                      {project.category === 'ai' ? 'AI System' : 'Architecture'}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-wrap gap-1.5">
                    {project.stack?.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-tag border border-espresso-border bg-espresso-light/90 px-2 py-0.5 text-[10px] font-medium text-cream/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );

              return (
                <div key={project.id} className="project-card-item">
                  <div
                    className={`group flex h-full flex-col rounded-frame border border-sand bg-cream p-4 text-ink shadow-lg transition-[transform,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-orange ${rotateClass}`}
                  >
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live preview`}
                        className="block rounded-card focus:outline-none"
                      >
                        {previewMedia}
                      </a>
                    ) : (
                      previewMedia
                    )}

                    <div className="mt-4 flex flex-1 flex-col justify-between px-1">
                      <div>
                        <span className="inline-block rounded-tag border border-sand bg-surface px-2.5 py-1 text-xs font-medium text-ink">
                          {project.tag}
                        </span>

                        <h3 className="mt-3 font-display text-lg font-bold text-ink transition-colors group-hover:text-orange-text">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink/85">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-4">
                        {project.stack && project.image && (
                          <div className="mb-3.5 flex flex-wrap gap-1.5 border-t border-sand/80 pt-3">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-tag border border-sand bg-surface px-2 py-0.5 text-[10px] font-medium text-ink/80"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}

                        {(project.live || project.github) && (
                          <div className="flex items-center gap-2.5 border-t border-sand/80 pt-3.5">
                            {project.live && (
                              <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit ${project.title} live site`}
                                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-btn bg-orange-hover px-3 py-2 text-xs font-semibold text-[#FFFDF8] transition-colors duration-200 hover:bg-orange-text"
                              >
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Live</span>
                              </a>
                            )}

                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${project.title} on GitHub`}
                                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-btn border border-sand bg-surface px-3 py-2 text-xs font-semibold text-ink transition-colors duration-200 hover:border-orange hover:text-orange-text"
                              >
                                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>GitHub</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="project-card-item mt-9 rounded-frame border border-espresso-border bg-espresso/85 p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-orange/35 bg-orange/15 px-3 py-1 text-xs font-semibold text-orange">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Coming Soon</span>
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-cream">
                  AI Projects — Coming Soon
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/80 sm:text-base">
                  Upcoming AI-powered full stack workflows, LLM integrations, RAG pipelines, and
                  intelligent automation projects are currently in progress.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 md:max-w-xs md:justify-end">
                {['LLM APIs', 'Spring AI', 'RAG Pipelines', 'AI Dev Tools', 'Automation'].map(
                  (focus) => (
                    <span
                      key={focus}
                      className="rounded-tag border border-espresso-border bg-espresso-light px-3 py-1.5 text-xs font-medium text-cream/90"
                    >
                      {focus}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
