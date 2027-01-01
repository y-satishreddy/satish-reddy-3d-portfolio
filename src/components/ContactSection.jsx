import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Phone,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import InteractiveCubeGrid from './InteractiveCubeGrid';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection({ onNavigate }) {
  const sectionRef = useRef(null);
  const [copiedField, setCopiedField] = useState('');
  const copyTimerRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set('.contact-reveal', { y: 18, opacity: 0 });
      ScrollTrigger.batch('.contact-reveal', {
        start: 'top 92%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.52,
            stagger: 0.07,
            ease: 'power3.out',
            overwrite: true,
            clearProps: 'transform,opacity',
          }),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard API unavailable; mailto/tel links remain active
    }
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#E3D4B8] bg-cream pt-14 pb-8 text-[#14110E] sm:pt-16"
    >
      {/* Same interactive pixel cube grid pattern as About, Experience & Skills */}
      <InteractiveCubeGrid />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Bento Card Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Warm Orange CTA Card */}
          <div
            data-exclude-pixels="true"
            className="contact-reveal flex flex-col justify-between rounded-frame border border-orange/40 bg-gradient-to-br from-[#E86A1F] via-[#D95D16] to-[#C95210] p-6 text-[#FFFDF8] shadow-[0_18px_40px_rgba(201,82,16,0.2)] sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cream/35 bg-cream/15 px-3 py-1 text-xs font-semibold text-[#FFFDF8]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFFDF8] opacity-80" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFFDF8]" />
                </span>
                <span>Open to Java Full Stack Developer &amp; Web Development Opportunities</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-extrabold leading-[1.16] tracking-tight text-[#FFFDF8] sm:text-3xl lg:text-[2.15rem]">
                Let&apos;s Build Something Together
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/95 sm:text-[15px]">
                Looking for a Java Full Stack Developer or need a website for your business? I
                build backend applications, RESTful APIs, React.js applications, responsive
                websites, and modern landing pages.
              </p>

              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-cream/90 sm:text-[15px]">
                I&apos;m open to full-time development opportunities, freelance website projects,
                and collaborations.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-2 rounded-btn bg-[#FFFDF8] px-5 py-2.5 text-sm font-bold text-orange-text shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-cream"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.cvPath}
                download="Satish_Reddy_CV.pdf"
                className="inline-flex items-center gap-2 rounded-btn border border-cream/35 bg-cream/15 px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] transition-colors duration-200 hover:bg-[#FFFDF8] hover:text-orange-text"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Stacked Contact & Social Cards */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Direct Contact Card (Email & Phone) */}
            <div
              data-exclude-pixels="true"
              className="contact-reveal flex flex-1 flex-col justify-center divide-y divide-sand/80 rounded-frame border border-sand bg-surface px-5 py-2 shadow-[0_10px_28px_rgba(20,17,14,0.04)]"
            >
              {/* Email Row */}
              <div className="flex flex-col items-start gap-2.5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex w-full min-w-0 flex-1 items-center gap-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-btn bg-orange/12 text-orange-text transition-colors duration-200 group-hover:bg-orange-hover group-hover:text-[#FFFDF8]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-orange-text">
                      Email
                    </span>
                    <span className="block break-all text-[13px] font-semibold text-ink transition-colors group-hover:text-orange-text sm:truncate sm:text-sm">
                      {PROFILE.email}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  aria-label="Copy email address"
                  className={`ml-12 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-tag border px-2.5 py-1 text-[11px] font-semibold transition-colors sm:ml-0 ${
                    copiedField === 'email'
                      ? 'border-orange-hover bg-orange-hover text-[#FFFDF8]'
                      : 'border-sand bg-cream/60 text-ink/85 hover:border-orange hover:text-orange-text'
                  }`}
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Row */}
              <div className="flex items-center justify-between gap-3 py-3.5">
                <a
                  href="tel:+919390526524"
                  className="group flex min-w-0 flex-1 items-center gap-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-btn bg-orange/12 text-orange-text transition-colors duration-200 group-hover:bg-orange-hover group-hover:text-[#FFFDF8]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-orange-text">
                      Phone
                    </span>
                    <span className="block truncate text-sm font-semibold text-ink transition-colors group-hover:text-orange-text">
                      {PROFILE.phone}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  aria-label="Copy phone number"
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-tag border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    copiedField === 'phone'
                      ? 'border-orange-hover bg-orange-hover text-[#FFFDF8]'
                      : 'border-sand bg-cream/60 text-ink/85 hover:border-orange hover:text-orange-text'
                  }`}
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Socials Card */}
            <div
              data-exclude-pixels="true"
              className="contact-reveal rounded-frame border border-sand bg-surface p-5 shadow-[0_10px_28px_rgba(20,17,14,0.04)]"
            >
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Connect
              </span>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-btn border border-sand bg-cream/45 px-3.5 py-2 text-xs font-semibold text-ink transition-colors duration-200 hover:border-orange hover:bg-cream hover:text-orange-text"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-orange-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div
          data-exclude-pixels="true"
          className="contact-reveal mt-8 flex flex-col items-center justify-between gap-3 border-t border-sand pt-5 text-xs text-ink-muted sm:flex-row"
        >
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}
          </p>

          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sand bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-orange hover:text-orange-text"
          >
            <span>Back to Top</span>
            <ArrowUp
              className="h-3.5 w-3.5 text-orange-text transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
