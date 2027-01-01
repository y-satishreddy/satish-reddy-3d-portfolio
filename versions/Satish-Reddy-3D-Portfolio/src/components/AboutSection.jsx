import { Award, Compass, Crown, GraduationCap, MapPin, Sprout } from 'lucide-react';
import TiltCard3D from './TiltCard3D';
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  SECTION_COPY,
} from '../data/portfolioData';

export default function AboutSection() {
  const copy = SECTION_COPY.about;

  return (
    <section
      id="about"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="reveal-up max-w-3xl mb-14">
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

      {/* Bento 3D Spatial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Origin & Journey Card */}
        <TiltCard3D
          maxTilt={6}
          depth={12}
          className="reveal-up lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono text-[var(--accent)] mb-5">
              <Compass className="w-3.5 h-3.5" />
              Engineering Ethos
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f8fafc] mb-4">
              Quality over haste. Systems that endure.
            </h3>

            <p className="text-slate-300 leading-relaxed mb-4">{PROFILE.bio}</p>
            <p className="text-slate-400 leading-relaxed mb-6">
              {PROFILE.philosophy}
            </p>
          </div>

          {/* City Route Trail */}
          <div className="pt-5 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
              Geographic Trajectory
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {PROFILE.location.journey.map((city, idx) => (
                <div key={city} className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-tech font-medium border ${
                      idx === PROFILE.location.journey.length - 1
                        ? 'bg-[var(--accent)]/15 border-[var(--accent)]/50 text-[var(--accent)]'
                        : 'bg-white/[0.04] border-white/10 text-slate-300'
                    }`}
                  >
                    {city}
                  </span>
                  {idx < PROFILE.location.journey.length - 1 && (
                    <span className="text-slate-600 font-mono text-xs">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </TiltCard3D>

        {/* Right Column: Chess + Gardening + Education */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Personal Craft Card (Chess & Gardening) */}
          <TiltCard3D maxTilt={8} depth={14} className="reveal-up p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-3)] mb-3">
              Beyond Code · Craft Mindset
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="p-2.5 rounded-xl bg-[var(--accent)]/12 border border-[var(--accent)]/30 text-[var(--accent)] shrink-0">
                  <Crown className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-tech font-semibold text-sm text-[#f8fafc]">
                    {PROFILE.personalCraft.interests[0].title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {PROFILE.personalCraft.interests[0].note}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="p-2.5 rounded-xl bg-emerald-400/12 border border-emerald-400/30 text-emerald-300 shrink-0">
                  <Sprout className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-tech font-semibold text-sm text-[#f8fafc]">
                    {PROFILE.personalCraft.interests[1].title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {PROFILE.personalCraft.interests[1].note}
                  </p>
                </div>
              </div>
            </div>
          </TiltCard3D>

          {/* Education & Certifications Card */}
          <TiltCard3D maxTilt={7} depth={12} className="reveal-up p-6">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-2)] mb-4">
              <GraduationCap className="w-4 h-4" />
              Education &amp; Credentials
            </div>

            <div className="space-y-3 mb-5">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="font-tech text-sm font-semibold text-[#f8fafc]">
                      {edu.degree}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {edu.institution} · {edu.location}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block px-2 py-0.5 rounded-md text-[11px] font-mono bg-[var(--accent)]/12 text-[var(--accent)] border border-[var(--accent)]/30">
                      {edu.score}
                    </span>
                    <div className="text-[10px] font-mono text-slate-500 mt-1">
                      {edu.period}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-start gap-2.5 p-2.5 rounded-lg bg-white/[0.02] border border-white/10"
                >
                  <Award className="w-4 h-4 text-[var(--accent-3)] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-tech text-xs font-semibold text-slate-100">
                      {cert.title}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {cert.issuer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}
