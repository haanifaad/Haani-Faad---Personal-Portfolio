import { useEffect, useState } from 'react';
import { ArrowUpRight, BarChart3, Check, Copy, Github, Mail } from 'lucide-react';
import { CONTACT_COPY, PERSONAL_CONFIG } from '../data/portfolio';
import { InteractiveCard } from '../components/InteractiveCard';
import { MagneticButton } from '../components/MagneticButton';
import { PageHeroHeader } from '../components/layout/PageHeroHeader';
import { PageTransition } from '../components/transitions/PageTransition';

export function ContactPage() {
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
    <PageTransition>
      <PageHeroHeader
        eyebrow={CONTACT_COPY.eyebrow}
        title={CONTACT_COPY.heading}
        lead={CONTACT_COPY.lead}
        meta={['Direct Email', 'GitHub', 'Kaggle']}
        sceneVariant="contact"
        sceneAriaLabel="Minimal twin floating optical glass lenses illuminated in studio light"
        actions={
          <>
            <MagneticButton
              href={`mailto:${PERSONAL_CONFIG.email}`}
              variant="primary"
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
            >
              {copied ? (
                <Check className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied Email' : 'Copy Email'}</span>
            </MagneticButton>
          </>
        }
      />

      <section className="relative bg-gradient-to-b from-[#FAFBFD] to-[#F4F7FC] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="glass-contact rounded-[32px] p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {/* Email Card */}
              <InteractiveCard
                theme="light"
                maxTiltDeg={2.2}
                className="group rounded-2xl border border-white/95 bg-white/80 p-6 hover:border-[#2563EB]/35 hover:bg-white transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F7FC] text-[#0B1324] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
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
                  Open in your email app or copy with one click.
                </p>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] hover:underline cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied address' : 'Copy address'}</span>
                </button>
              </InteractiveCard>

              {/* GitHub Card */}
              <InteractiveCard
                theme="light"
                maxTiltDeg={2.2}
                className="group rounded-2xl border border-white/95 bg-white/80 hover:border-[#2563EB]/35 hover:bg-white transition-all"
              >
                <a
                  href={PERSONAL_CONFIG.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F7FC] text-[#0B1324] group-hover:bg-[#0B1324] group-hover:text-white transition-colors">
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-5">
                    <h2 className="font-display text-xl font-semibold tracking-tight text-[#0B1324] group-hover:text-[#2563EB] transition-colors">
                      GitHub
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      github.com/haanifaad
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">
                      Follow code repositories including SPARK 2.0 and ongoing builds.
                    </p>
                  </div>
                </a>
              </InteractiveCard>

              {/* Kaggle Card */}
              <InteractiveCard
                theme="light"
                maxTiltDeg={2.2}
                className="group rounded-2xl border border-white/95 bg-white/80 hover:border-[#2563EB]/35 hover:bg-white transition-all"
              >
                <a
                  href={PERSONAL_CONFIG.links.kaggle}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F7FC] text-[#0B1324] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                      <BarChart3 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-5">
                    <h2 className="font-display text-xl font-semibold tracking-tight text-[#0B1324] group-hover:text-[#2563EB] transition-colors">
                      Kaggle
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      kaggle.com/haanifaad
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">
                      Machine learning exploration, datasets, and notebook studies.
                    </p>
                  </div>
                </a>
              </InteractiveCard>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
