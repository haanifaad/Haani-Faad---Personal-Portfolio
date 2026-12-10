import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUp,
  ArrowUpRight,
  BarChart3,
  Check,
  Copy,
  Github,
  Mail,
} from 'lucide-react';
import { ALL_NAV_ITEMS, PERSONAL_CONFIG, type SectionId } from '../../data/portfolio';
import { InteractiveCard } from '../InteractiveCard';
import { MagneticButton } from '../MagneticButton';

interface ContactSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

export function ContactSection({ onNavigate }: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 2600);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PERSONAL_CONFIG.email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = PERSONAL_CONFIG.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopied(true);
    } catch {
      setCopied(true);
    }
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#F7F8FA] pt-24 pb-12 sm:pt-28 lg:pt-32 border-t border-[#0B1324]/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Main Contact Callout */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#2563EB]">Contact</p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#0B1324]">
              Let&apos;s talk ideas, experiments, and what&apos;s next.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-[1.7] text-slate-600">
              Whether you want to discuss artificial intelligence, software engineering, open experiments, or follow ongoing work on GitHub and Kaggle, feel free to reach out.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
            <MagneticButton
              href={`mailto:${PERSONAL_CONFIG.email}`}
              variant="primary"
              cursorLabel="Email"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send Email</span>
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              onClick={handleCopyEmail}
              ariaLabel={
                copied
                  ? 'Email address copied to clipboard'
                  : `Copy email address ${PERSONAL_CONFIG.email}`
              }
              cursorLabel={copied ? 'Copied' : 'Copy'}
            >
              {copied ? (
                <Check className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied Email' : 'Copy Email'}</span>
            </MagneticButton>
          </div>
        </motion.div>

        {/* Direct Links Grid: Email, GitHub, Kaggle */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Email Card */}
          <InteractiveCard
            theme="light"
            maxTiltDeg={2.5}
            className="group rounded-2xl border border-[#0B1324]/[0.09] bg-white p-6 hover:border-[#2563EB]/40 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F8FA] text-[#0B1324] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <span
                aria-live="polite"
                className="text-xs font-medium text-[#2563EB]"
              >
                {copied ? 'Copied to clipboard' : 'Direct Email'}
              </span>
            </div>

            <a
              href={`mailto:${PERSONAL_CONFIG.email}`}
              className="mt-5 block font-display text-lg font-semibold tracking-tight text-[#0B1324] hover:text-[#2563EB] transition-colors break-all"
            >
              {PERSONAL_CONFIG.email}
            </a>
            <p className="mt-1.5 text-xs text-slate-500">
              Open in your default mail client or copy above.
            </p>
          </InteractiveCard>

          {/* GitHub Card */}
          <InteractiveCard
            theme="light"
            maxTiltDeg={2.5}
            cursorLabel="GitHub"
            className="group rounded-2xl border border-[#0B1324]/[0.09] bg-white hover:border-[#2563EB]/40 transition-colors"
          >
            <a
              href={PERSONAL_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full flex-col justify-between p-6"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F8FA] text-[#0B1324] group-hover:bg-[#0B1324] group-hover:text-white transition-colors">
                  <Github className="h-4 w-4" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5">
                <p className="font-display text-lg font-semibold tracking-tight text-[#0B1324] group-hover:text-[#2563EB] transition-colors">
                  GitHub
                </p>
                <p className="mt-1.5 text-xs text-slate-500">
                  github.com/haanifaad
                </p>
              </div>
            </a>
          </InteractiveCard>

          {/* Kaggle Card */}
          <InteractiveCard
            theme="light"
            maxTiltDeg={2.5}
            cursorLabel="Kaggle"
            className="group rounded-2xl border border-[#0B1324]/[0.09] bg-white hover:border-[#2563EB]/40 transition-colors"
          >
            <a
              href={PERSONAL_CONFIG.links.kaggle}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full flex-col justify-between p-6"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F8FA] text-[#0B1324] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                  <BarChart3 className="h-4 w-4" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5">
                <p className="font-display text-lg font-semibold tracking-tight text-[#0B1324] group-hover:text-[#2563EB] transition-colors">
                  Kaggle
                </p>
                <p className="mt-1.5 text-xs text-slate-500">
                  kaggle.com/haanifaad
                </p>
              </div>
            </a>
          </InteractiveCard>
        </div>

        {/* Clean Footer Bar */}
        <div className="mt-16 flex flex-col gap-6 border-t border-[#0B1324]/[0.09] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
            <span className="font-medium text-[#0B1324]">
              {PERSONAL_CONFIG.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>{PERSONAL_CONFIG.headline}</span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <nav aria-label="Footer navigation" className="hidden md:flex items-center gap-5 text-xs text-slate-500">
              {ALL_NAV_ITEMS.slice(0, 5).map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="hover:text-[#0B1324] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center gap-2 rounded-lg border border-[#0B1324]/12 bg-white px-3.5 py-2 text-xs font-medium text-[#0B1324] hover:border-[#2563EB]/45 hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
