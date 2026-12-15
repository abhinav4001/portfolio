import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ENGINEER_CONTACT, PROJECTS, type ProjectItem } from "@/data/portfolio";
import "./frost.css";

interface FloatingNavProps {
  onOpenProject: (project: ProjectItem) => void;
  onMenuOpenChange?: (open: boolean) => void;
}

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Projects" },
  { href: "#credentials", label: "Credentials" },
  { href: "#contact", label: "Contact" },
] as const;

export function FloatingNav({ onOpenProject, onMenuOpenChange }: FloatingNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  const quickProjects = PROJECTS.slice(0, 2);

  useEffect(() => {
    onMenuOpenChange?.(menuOpen);
    if (menuOpen) {
      wasOpen.current = true;
      document.body.style.overflow = "hidden";
      window.setTimeout(() => closeRef.current?.focus(), 20);
    } else {
      if (!document.querySelector('[role="dialog"]')) {
        document.body.style.overflow = "";
      }
      if (wasOpen.current) {
        wasOpen.current = false;
        triggerRef.current?.focus();
      }
    }
    return () => {
      if (!document.querySelector('[role="dialog"]')) {
        document.body.style.overflow = "";
      }
    };
  }, [menuOpen, onMenuOpenChange]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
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
  }, [menuOpen]);

  const handleJump = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[min(calc(100vw-24px),740px)]">
        <nav
          aria-label="Primary navigation"
          className="liquid-frost rounded-full flex items-center justify-between gap-3 px-4 py-2.5 text-[var(--ink)]"
        >
          {/* Bespoke open-frame geometric monogram + ABHINAV P S */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleJump("#top");
            }}
            className="font-serif-editorial flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-full text-xs sm:text-sm font-bold tracking-[-0.01em] uppercase text-[var(--ink)] hover:text-[var(--accent-bright)] transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <path
                d="M14 52L29.5 11H34.5L50 52"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path d="M21.5 39H40.5" stroke="currentColor" strokeWidth="4.5" strokeLinecap="square" />
              <circle cx="48" cy="14" r="4.5" fill="#ef3b43" />
            </svg>
            <span className="whitespace-nowrap">ABHINAV P S</span>
          </a>

          <ul className="hidden md:flex items-center gap-1.5" role="list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleJump(item.href);
                  }}
                  className="font-serif-editorial px-3.5 py-1.5 rounded-full text-sm font-semibold tracking-[-0.01em] text-[var(--ink)]/90 hover:text-white hover:bg-white/[0.08] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="floating-split-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="btn-tactile font-serif-editorial inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.04em] uppercase text-white cursor-pointer shrink-0"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <span>{menuOpen ? "CLOSE" : "MENU"}</span>
            {menuOpen ? (
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Menu className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="floating-split-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 flex items-start justify-center pt-22 px-4 sm:px-6 pb-6 bg-black/45 backdrop-blur-xs"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMenuOpen(false);
            }}
          >
            <motion.div
              ref={panelRef}
              data-lenis-prevent
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className="surface-grain relative w-full max-w-3xl max-h-[82vh] overflow-y-auto rounded-2xl border border-white/10 p-6 sm:p-7 text-[#F5F2EB] shadow-2xl"
              style={{ backgroundColor: "#111113" }}
            >
              <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white/60">
                  INDEX // QUICK NAVIGATION
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close quick menu"
                  className="btn-tactile inline-flex items-center justify-center w-8 h-8 rounded-md text-white cursor-pointer"
                  style={{ backgroundColor: "var(--accent)" }}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-7">
                <div className="md:col-span-6 flex flex-col justify-between gap-6">
                  <ul className="space-y-1" role="list">
                    {[
                      { href: "#top", code: "00", label: "Home" },
                      { href: "#about", code: "01", label: "About" },
                      { href: "#work", code: "02", label: "Projects" },
                      { href: "#credentials", code: "03", label: "Credentials & Toolbox" },
                      { href: "#contact", code: "04", label: "Contact" },
                    ].map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleJump(item.href);
                          }}
                          className="group flex items-baseline justify-between py-2 px-2.5 rounded-lg hover:bg-white/[0.05] transition-colors"
                        >
                          <span className="flex items-baseline gap-3">
                            <span className="font-mono-tech text-[11px] text-[var(--accent-bright)]">
                              {item.code}
                            </span>
                            <span className="font-serif-editorial text-2xl sm:text-3xl text-[#F5F2EB] group-hover:text-white">
                              {item.label}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="w-4 h-4 text-white/40 group-hover:text-[var(--accent-bright)] transition-colors"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2.5">
                    <p className="text-sm font-semibold text-white">
                      {ENGINEER_CONTACT.name} · {ENGINEER_CONTACT.degree}
                    </p>
                    <p className="font-mono-tech text-[11px] text-white/65">
                      {ENGINEER_CONTACT.location} · Full-Stack &amp; Applied AI
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-white/10 font-mono-tech text-[11px]">
                      <a
                        href={ENGINEER_CONTACT.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/85 hover:text-[var(--accent-bright)] transition-colors"
                      >
                        GITHUB ↗
                      </a>
                      <a
                        href={ENGINEER_CONTACT.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/85 hover:text-[var(--accent-bright)] transition-colors"
                      >
                        LINKEDIN ↗
                      </a>
                      <a
                        href={ENGINEER_CONTACT.resumePdfPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--accent-bright)] hover:underline"
                      >
                        RESUME PDF ↗
                      </a>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-6 flex flex-col gap-3.5">
                  <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white/55">
                    FEATURED CASE STUDIES
                  </p>
                  {quickProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenProject(project);
                      }}
                      className="btn-tactile group text-left rounded-xl border border-white/10 bg-white/[0.03] p-3 flex items-center gap-3.5 cursor-pointer hover:border-white/25"
                    >
                      <div className="w-24 aspect-[16/10] rounded-md overflow-hidden bg-[#141416] shrink-0">
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          width={project.imageWidth}
                          height={project.imageHeight}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono-tech text-[10px] text-[var(--accent-bright)]">
                          {project.code}
                        </p>
                        <h3 className="font-serif-editorial text-2xl text-white truncate">
                          {project.title}
                        </h3>
                        <p className="font-mono-tech text-[10px] text-white/60 truncate">
                          {project.coreStack.slice(0, 3).join(" · ")}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-white/50 group-hover:text-[var(--accent-bright)] shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
