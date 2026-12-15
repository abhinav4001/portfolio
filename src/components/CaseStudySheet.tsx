import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

interface CaseStudySheetProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CaseStudySheet({ project, onClose, onSelectProject }: CaseStudySheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (project) {
      if (!lastFocusedRef.current && document.activeElement instanceof HTMLElement) {
        lastFocusedRef.current = document.activeElement;
      }
      document.body.style.overflow = "hidden";
      window.setTimeout(() => closeBtnRef.current?.focus(), 20);
    } else {
      if (!document.querySelector('[role="dialog"]')) {
        document.body.style.overflow = "";
      }
      if (lastFocusedRef.current) {
        lastFocusedRef.current.focus();
        lastFocusedRef.current = null;
      }
    }
    return () => {
      if (!document.querySelector('[role="dialog"]')) {
        document.body.style.overflow = "";
      }
    };
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && sheetRef.current) {
        const focusables = sheetRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  const idx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject = idx >= 0 ? PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length] : undefined;
  const nextProject = idx >= 0 ? PROJECTS[(idx + 1) % PROJECTS.length] : undefined;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-sheet-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={sheetRef}
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="surface-grain relative w-full max-w-3xl h-full overflow-y-auto border-l border-white/10 text-[#F5F2EB] shadow-2xl"
            style={{ backgroundColor: "#111113" }}
          >
            {/* Sticky Header */}
            <div
              className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-8 py-4 border-b border-white/10"
              style={{
                backgroundColor: "rgba(20, 20, 22, 0.92)",
                backdropFilter: "blur(12px)",
              }}
            >
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.1em] uppercase text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>BACK TO PORTFOLIO</span>
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="btn-tactile inline-flex items-center justify-center w-9 h-9 rounded-md text-white cursor-pointer"
                style={{ backgroundColor: "var(--accent)" }}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="relative z-10 px-5 sm:px-8 py-8 sm:py-10 space-y-10">
              {/* Wide Visual Stage */}
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0B0B0D]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={project.imageWidth}
                  height={project.imageHeight}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Monumental Title + Thesis */}
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--accent-bright)]">
                  {project.code} // {project.stamp}
                </p>
                <h2
                  id="case-study-sheet-title"
                  className="mt-2 font-serif-editorial text-4xl sm:text-5xl leading-[1.02] text-white"
                >
                  {project.title}
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-white/75">
                  {project.thesis}
                </p>
              </div>

              {/* Swiss 4-Column Micro-Metadata Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border-y border-white/12 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
                <div className="p-3.5 sm:p-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.12em] text-white/50">
                    YEAR
                  </p>
                  <p className="mt-1 font-mono-tech text-xs text-white">{project.year}</p>
                </div>
                <div className="p-3.5 sm:p-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.12em] text-white/50">
                    CATEGORY
                  </p>
                  <p className="mt-1 font-mono-tech text-xs text-white">{project.category}</p>
                </div>
                <div className="p-3.5 sm:p-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.12em] text-white/50">
                    STACK
                  </p>
                  <p className="mt-1 font-mono-tech text-xs text-white">
                    {project.coreStack.slice(0, 3).join(", ")}
                  </p>
                </div>
                <div className="p-3.5 sm:p-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.12em] text-white/50">
                    STATUS
                  </p>
                  <p className="mt-1 font-mono-tech text-xs text-emerald-400">{project.status}</p>
                </div>
              </div>

              {/* 01 / Problem & Objective */}
              <section className="space-y-2.5">
                <h3 className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--accent-bright)]">
                  01 / PROBLEM &amp; OBJECTIVE
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-white/85">
                  {project.caseStudy.problem}
                </p>
              </section>

              {/* 02 / Architecture & Flow */}
              <section className="space-y-3">
                <h3 className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--accent-bright)]">
                  02 / ARCHITECTURE &amp; FLOW
                </h3>
                <div className="rounded-xl border border-white/10 bg-black/40 p-4 sm:p-5 overflow-x-auto">
                  <pre className="font-mono-tech text-[11px] sm:text-xs leading-relaxed text-[#F5F2EB] whitespace-pre">
                    {project.caseStudy.architectureDiagram}
                  </pre>
                </div>
              </section>

              {/* 03 / Engineering Trade-offs */}
              <section className="space-y-3">
                <h3 className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--accent-bright)]">
                  03 / ENGINEERING TRADE-OFFS
                </h3>
                <ul className="space-y-2.5">
                  {project.caseStudy.tradeoffs.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-white/85"
                    >
                      <span
                        className="mt-2 inline-block w-1.5 h-1.5 bg-[var(--accent-bright)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* External Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 rounded-md font-mono-tech text-xs font-medium tracking-[0.06em] text-white"
                    style={{ backgroundColor: "var(--accent)" }}
                  >
                    <span>GITHUB REPOSITORY</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white text-[#141416] font-mono-tech text-xs font-medium tracking-[0.06em]"
                  >
                    <span>LIVE SITE</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  </a>
                )}
              </div>

              {/* Previous / Next Project Navigation */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                {prevProject ? (
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="group inline-flex items-center gap-2 text-left font-mono-tech text-xs text-white/65 hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowLeft
                      className="w-3.5 h-3.5 group-hover:text-[var(--accent-bright)]"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-[10px] text-white/45">PREVIOUS</span>
                      {prevProject.title}
                    </span>
                  </button>
                ) : (
                  <span />
                )}

                {nextProject ? (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="group inline-flex items-center gap-2 text-right font-mono-tech text-xs text-white/65 hover:text-white transition-colors cursor-pointer"
                  >
                    <span>
                      <span className="block text-[10px] text-white/45">NEXT</span>
                      {nextProject.title}
                    </span>
                    <ArrowRight
                      className="w-3.5 h-3.5 group-hover:text-[var(--accent-bright)]"
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <span />
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
