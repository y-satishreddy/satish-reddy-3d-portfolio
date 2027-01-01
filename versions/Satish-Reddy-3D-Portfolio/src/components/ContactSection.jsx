import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import MagneticButton from './MagneticButton';
import TiltCard3D from './TiltCard3D';
import { PROFILE, SECTION_COPY } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    topic: 'Full-Stack / Java Engineering',
    message: '',
  });
  const [submittedNote, setSubmittedNote] = useState('');

  const copy = SECTION_COPY.contact;

  const handleCopyEmail = async () => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = PROFILE.contact.emailHref;
    }
  };

  const handleBriefSubmit = (e) => {
    e.preventDefault();
    soundEngine.playPortal();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${formState.topic} — ${formState.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Satish,\n\nName: ${formState.name}\nEmail: ${formState.email}\nFocus: ${formState.topic}\n\nMessage:\n${formState.message}\n`
    );
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
    setSubmittedNote(
      'Opening your default mail client with your formatted project brief.'
    );
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      {/* Header */}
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Direct Channels & Social Orbit */}
        <TiltCard3D
          maxTilt={6}
          depth={12}
          className="reveal-up lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[var(--accent)]/12 border border-[var(--accent)]/35 text-[var(--accent)] mb-5">
              Direct Channels · {PROFILE.location.current}
            </span>

            <h3 className="font-display text-2xl font-bold text-[#f8fafc] mb-3">
              Ready for full-time roles, freelance builds &amp; 3D collaborations.
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              Reach out directly via email or phone, or explore my production code
              and repositories across GitHub and LinkedIn.
            </p>

            {/* Email & Copy Action */}
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/12 flex items-center justify-between gap-3">
                <a
                  href={PROFILE.contact.emailHref}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="p-2.5 rounded-xl bg-[var(--accent)]/15 text-[var(--accent)] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400">
                      Email
                    </div>
                    <div className="text-sm font-tech font-medium text-[#f8fafc] truncate group-hover:text-[var(--accent)] transition-colors">
                      {PROFILE.contact.email}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 text-slate-200 cursor-pointer shrink-0 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.contact.phoneHref}
                onClick={() => soundEngine.playClick()}
                className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 hover:border-[var(--accent)]/40 transition-all flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[var(--accent-2)]/15 text-[var(--accent-2)] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">
                      Phone / WhatsApp
                    </div>
                    <div className="text-sm font-tech font-medium text-[#f8fafc]">
                      {PROFILE.contact.phone}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="pt-5 border-t border-white/10">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-3">
              Connect Online
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {PROFILE.socialLinks.map((social) => {
                const Icon = SOCIAL_ICONS[social.id] || ArrowUpRight;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className="group p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.09] border border-white/10 hover:border-[var(--accent)]/50 transition-all flex flex-col items-center text-center gap-1.5"
                  >
                    <Icon className="w-4 h-4 text-slate-300 group-hover:text-[var(--accent)] transition-colors" />
                    <span className="font-tech text-xs font-medium text-slate-200">
                      {social.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </TiltCard3D>

        {/* Right: Interactive Project Brief Composer */}
        <TiltCard3D
          maxTilt={5}
          depth={10}
          className="reveal-up lg:col-span-7 p-6 sm:p-8"
        >
          <form onSubmit={handleBriefSubmit} className="space-y-4">
            <div className="flex items-center justify-between gap-3 mb-2">
              <h3 className="font-display text-2xl font-bold text-[#f8fafc]">
                Send a Project Brief
              </h3>
              <span className="font-mono text-[11px] text-slate-400">
                Direct mailto dispatch
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, name: e.target.value }))
                  }
                  placeholder="Alex Mercer"
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-sm text-[#f8fafc] placeholder:text-slate-500 focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, email: e.target.value }))
                  }
                  placeholder="alex@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-sm text-[#f8fafc] placeholder:text-slate-500 focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5"
              >
                Collaboration Track
              </label>
              <select
                id="contact-topic"
                value={formState.topic}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, topic: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#070b14] border border-white/15 text-sm text-[#f8fafc] focus:border-[var(--accent)] focus:outline-none"
              >
                <option value="Full-Stack / Java Engineering">
                  Full-Stack / Java Engineering
                </option>
                <option value="Interactive 3D & WebGL Website">
                  Interactive 3D &amp; WebGL Website
                </option>
                <option value="React / Next.js Product Build">
                  React / Next.js Product Build
                </option>
                <option value="High-Converting Landing Page">
                  High-Converting Landing Page
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5"
              >
                Project Context or Role Details
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={formState.message}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, message: e.target.value }))
                }
                placeholder="Tell me about the product, timeline, or engineering team..."
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-sm text-[#f8fafc] placeholder:text-slate-500 focus:border-[var(--accent)] focus:outline-none resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <MagneticButton
                type="submit"
                variant="primary"
                size="lg"
                icon={Send}
              >
                Launch Brief
              </MagneticButton>

              {submittedNote && (
                <p className="text-xs font-mono text-[var(--accent)]">
                  {submittedNote}
                </p>
              )}
            </div>
          </form>
        </TiltCard3D>
      </div>
    </section>
  );
}
