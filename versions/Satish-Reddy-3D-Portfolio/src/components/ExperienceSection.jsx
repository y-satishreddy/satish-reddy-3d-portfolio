import { useState } from 'react';
import { Briefcase, Calendar, CheckCircle2, ChevronDown, MapPin } from 'lucide-react';
import TiltCard3D from './TiltCard3D';
import { EXPERIENCE, SECTION_COPY, SERVICES } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function ExperienceSection() {
  const [expandedId, setExpandedId] = useState(EXPERIENCE[0].id);
  const expCopy = SECTION_COPY.experience;
  const srvCopy = SECTION_COPY.services;

  return (
    <section
      id="experience"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      {/* Experience Header */}
      <div className="reveal-up max-w-3xl mb-14">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
          {expCopy.eyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#f8fafc] mb-4">
          {expCopy.title}
        </h2>
        <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed">
          {expCopy.subtitle}
        </p>
      </div>

      {/* Interactive 3D Timeline */}
      <div className="relative space-y-5 mb-24">
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-6 top-6 bottom-6 w-[2px] bg-gradient-to-b from-[var(--accent)] via-[var(--accent-2)] to-transparent opacity-40"
        />

        {EXPERIENCE.map((exp, idx) => {
          const isOpen = expandedId === exp.id;
          return (
            <div key={exp.id} className="reveal-up relative md:pl-16">
              {/* Timeline Beacon Dot */}
              <div
                aria-hidden="true"
                className={`hidden md:flex absolute left-[15px] top-7 w-6 h-6 rounded-full items-center justify-center border transition-all ${
                  isOpen
                    ? 'bg-[var(--accent)] border-white shadow-[0_0_20px_var(--glow)] scale-110'
                    : 'bg-[#070b14] border-white/25'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    isOpen ? 'bg-[#05070d]' : 'bg-slate-400'
                  }`}
                />
              </div>

              <TiltCard3D
                maxTilt={4}
                depth={10}
                className={`p-6 sm:p-7 transition-all ${
                  isOpen ? 'border-[var(--accent)]/40' : ''
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    soundEngine.playClick();
                    setExpandedId((prev) => (prev === exp.id ? '' : exp.id));
                  }}
                  className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                        0{idx + 1} · {exp.company}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/[0.05] border border-white/10 text-slate-300">
                        <Calendar className="w-3 h-3 text-[var(--accent-3)]" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#f8fafc] flex items-center gap-2.5">
                      <Briefcase className="w-5 h-5 text-[var(--accent)] shrink-0" />
                      <span>{exp.role}</span>
                    </h3>
                  </div>

                  <span
                    className={`self-start sm:self-center p-2 rounded-xl border border-white/15 bg-white/[0.05] text-slate-200 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 border-[var(--accent)]/50 text-[var(--accent)]' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                <p className="text-sm text-slate-300 leading-relaxed mt-3">
                  {exp.summary}
                </p>

                {isOpen && (
                  <div className="mt-5 pt-5 border-t border-white/10 space-y-4">
                    <ul className="space-y-2.5">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/[0.05] border border-white/10 text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </TiltCard3D>
            </div>
          );
        })}
      </div>

      {/* Capabilities & Services Grid */}
      <div className="reveal-up max-w-3xl mb-12">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-3)] mb-3">
          {srvCopy.eyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#f8fafc] mb-3">
          {srvCopy.title}
        </h2>
        <p className="text-base text-slate-300/90 leading-relaxed">
          {srvCopy.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICES.map((srv) => (
          <TiltCard3D
            key={srv.id}
            maxTilt={7}
            depth={14}
            className="reveal-up p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                  Service // {srv.number}
                </span>
                <span className="h-[1px] flex-1 bg-white/10" />
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#f8fafc] mb-2">
                {srv.title}
              </h3>
              <p className="font-tech text-sm text-slate-200 mb-3">
                {srv.headline}
              </p>
              <p className="text-sm text-slate-400 leading-relaxed mb-5">
                {srv.description}
              </p>
            </div>

            <ul className="space-y-2 pt-4 border-t border-white/10">
              {srv.deliverables.map((del) => (
                <li
                  key={del}
                  className="flex items-start gap-2 text-xs text-slate-300"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </TiltCard3D>
        ))}
      </div>
    </section>
  );
}
