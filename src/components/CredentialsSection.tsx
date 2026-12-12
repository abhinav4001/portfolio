import { ArrowUpRight } from "lucide-react";
import {
  EDUCATION,
  ENGINEER_CONTACT,
  EXPERIENCE,
  TOOLBOX_COLUMNS,
} from "@/data/portfolio";
import "./frost.css";

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="scroll-mt-28 py-20 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[var(--hairline)]"
      style={{ backgroundColor: "var(--bg-canvas)", color: "var(--ink)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Clean Editorial Header */}
        <div className="mb-12 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2
            id="credentials-heading"
            className="font-serif-editorial text-[clamp(2rem,8.5vw,3.75rem)] leading-[0.95] tracking-[-0.03em] uppercase text-[var(--ink)] [text-wrap:balance]"
          >
            Credentials
          </h2>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            EXPERIENCE &amp; EDUCATION · 2023 — 2027
          </p>
        </div>

        {/* Part A: Vertical Shelf-Style Cartridge Stack */}
        <div className="space-y-4">
          {/* Cartridge 01: Internship */}
          <div
            className="shelf-spine liquid-frost group p-2 sm:p-2.5 transition-transform duration-200"
            style={{ transitionTimingFunction: "var(--ease-out-expo)" }}
          >
            <div className="flex flex-col sm:flex-row items-stretch gap-2 sm:gap-2.5">
              <div className="flex-1 min-w-0 rounded-xl px-4 py-4 sm:px-6 sm:py-5 bg-[var(--surface-paper)] border border-[var(--hairline)]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-5">
                    <span className="font-mono-tech text-[11px] text-[var(--ink-muted)] shrink-0">
                      NO. 01
                    </span>
                    <span
                      className="hidden sm:inline-block w-2 h-2 rotate-45 border border-white/35 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h3 className="font-serif-editorial text-2xl sm:text-[28px] leading-tight text-[var(--ink)]">
                        {EXPERIENCE.company}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)]">
                        {EXPERIENCE.role} · {EXPERIENCE.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:justify-end shrink-0">
                    <span className="inline-block px-2.5 py-0.5 border border-[var(--accent-bright)] text-[var(--accent-bright)] font-mono-tech text-[10px] font-medium tracking-[0.08em] uppercase rounded-[2px] whitespace-nowrap">
                      {EXPERIENCE.period}
                    </span>
                    <span className="px-2 py-0.5 border border-[var(--hairline)] font-mono-tech text-[10px] tracking-[0.12em] text-[var(--ink-muted)] whitespace-nowrap">
                      INTERN
                    </span>
                  </div>
                </div>

                <ul className="mt-3.5 pt-3 border-t border-[var(--hairline)] space-y-2 text-xs sm:text-sm leading-relaxed text-[var(--ink-muted)]">
                  {EXPERIENCE.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 inline-block w-1 h-1 rounded-full bg-[var(--accent-bright)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={ENGINEER_CONTACT.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open GitHub Profile"
                className="flex items-center justify-between sm:justify-center px-4 py-2.5 sm:px-3.5 rounded-xl bg-white/[0.04] border border-[var(--hairline)] text-white/70 hover:text-[var(--accent-bright)] transition-colors shrink-0 font-mono-tech text-[11px] tracking-[0.1em] uppercase"
              >
                <span className="sm:hidden">View GitHub</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Cartridge 02: University Education */}
          <div
            className="shelf-spine liquid-frost group p-2 sm:p-2.5 transition-transform duration-200"
            style={{ transitionTimingFunction: "var(--ease-out-expo)" }}
          >
            <div className="flex flex-col sm:flex-row items-stretch gap-2 sm:gap-2.5">
              <div className="flex-1 min-w-0 rounded-xl px-4 py-4 sm:px-6 sm:py-5 bg-[var(--surface-paper)] border border-[var(--hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-5">
                  <span className="font-mono-tech text-[11px] text-[var(--ink-muted)] shrink-0">
                    NO. 02
                  </span>
                  <span
                    className="hidden sm:inline-block w-2 h-2 rotate-45 border border-white/35 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <h3 className="font-serif-editorial text-2xl sm:text-[26px] leading-tight text-[var(--ink)]">
                      {EDUCATION.university.institution}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)]">
                      {EDUCATION.university.degree} · {EDUCATION.university.location}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:justify-end shrink-0">
                  <span className="inline-block px-2.5 py-0.5 border border-[var(--accent-bright)] text-[var(--accent-bright)] font-mono-tech text-[10px] font-medium tracking-[0.08em] uppercase rounded-[2px] whitespace-nowrap">
                    CGPA {EDUCATION.university.cgpa}
                  </span>
                  <span className="px-2 py-0.5 border border-[var(--hairline)] font-mono-tech text-[10px] tracking-[0.12em] text-[var(--ink-muted)] whitespace-nowrap">
                    {EDUCATION.university.period}
                  </span>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="flex items-center justify-between sm:justify-center px-4 py-2.5 sm:px-3.5 rounded-xl bg-white/[0.04] border border-[var(--hairline)] text-white/45 shrink-0 font-mono-tech text-[10px] tracking-[0.1em] uppercase"
              >
                <span className="sm:hidden">Degree</span>
                <span>B.TECH</span>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: Technical Toolbox (Flat hairline ledger table, not glass) */}
        <div className="mt-16 sm:mt-20 pt-14 border-t border-[var(--hairline)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <h3 className="font-serif-editorial text-3xl sm:text-4xl text-[var(--ink)]">
              Technical Toolbox
            </h3>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
              FULL-STACK, APPLIED AI &amp; CORE CS
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[var(--hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)] bg-[var(--surface-paper)]">
            {TOOLBOX_COLUMNS.map((col) => (
              <div key={col.code} className="p-5 sm:p-6">
                <p className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--accent-bright)]">
                  {col.code} / {col.label}
                </p>
                <ul className="mt-4 space-y-1.5" role="list">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm font-medium text-[var(--ink)] border-b border-white/[0.06] pb-1 last:border-b-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
