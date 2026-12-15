import { ArrowUpRight } from "lucide-react";
import { ABOUT_ME, ENGINEER_CONTACT } from "@/data/portfolio";
import "./frost.css";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-28 py-20 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[var(--hairline)]"
      style={{ backgroundColor: "var(--bg-canvas)", color: "var(--ink)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2
            id="about-heading"
            className="font-serif-editorial text-[clamp(2.1rem,8.5vw,3.75rem)] leading-[0.95] tracking-[-0.03em] uppercase text-[var(--ink)] [text-wrap:balance]"
          >
            About
          </h2>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            {ABOUT_ME.kicker}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="font-serif-editorial text-2xl sm:text-3xl leading-[1.12] tracking-[-0.02em] text-[var(--ink)] [text-wrap:balance]">
              {ABOUT_ME.headline}
            </h3>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
              {ABOUT_ME.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={ENGINEER_CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--hairline)] bg-white/[0.04] font-mono-tech text-xs tracking-[0.06em] text-[var(--ink)] hover:border-[var(--ink)]"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-bright)]" aria-hidden="true" />
              </a>
              <a
                href={ENGINEER_CONTACT.resumePdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 rounded-md font-mono-tech text-xs font-medium tracking-[0.06em] text-white"
                style={{ backgroundColor: "var(--accent)" }}
              >
                <span>RESUME PDF</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* At-a-Glance Architectural Ledger */}
          <div className="lg:col-span-5 liquid-frost overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[var(--hairline)] flex items-center justify-between">
              <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--accent-bright)]">
                PROFILE // AT A GLANCE
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--ink-muted)]">
                {ENGINEER_CONTACT.handle}
              </span>
            </div>

            <dl className="divide-y divide-[var(--hairline)] bg-[var(--surface-paper)]">
              {ABOUT_ME.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="px-5 py-3.5 flex items-baseline justify-between gap-4"
                >
                  <dt className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)] shrink-0">
                    {fact.label}
                  </dt>
                  <dd className="min-w-0 break-words text-xs sm:text-sm font-medium text-right text-[var(--ink)]">
                    {"href" in fact && fact.href ? (
                      <a
                        href={fact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--accent-bright)] hover:underline"
                      >
                        <span>{fact.value}</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
