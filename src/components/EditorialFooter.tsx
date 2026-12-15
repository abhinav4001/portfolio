import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Check, Copy, FileDown, Mail } from "lucide-react";
import { ENGINEER_CONTACT } from "@/data/portfolio";

export function EditorialFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ENGINEER_CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${ENGINEER_CONTACT.email}`;
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="footer-contact-heading"
      className="surface-grain scroll-mt-28 relative overflow-hidden pt-24 sm:pt-28 pb-6 px-5 sm:px-8 lg:px-12 text-[#F5F2EB]"
      style={{ backgroundColor: "#08080a" }}
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[var(--accent-bright)]">
            04 / CONTACT &amp; DISPATCH
          </p>
          <h2
            id="footer-contact-heading"
            className="mt-3 font-serif-editorial text-4xl sm:text-6xl lg:text-[68px] leading-[0.98] tracking-[-0.02em] text-[#F5F2EB]"
          >
            Have something real to build? <em className="italic">Let&apos;s talk.</em>
          </h2>
        </div>

        {/* Tactile Liquid Glass Copy Email Capsule + Sharp Editorial Crimson Download Resume */}
        <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="liquid-glass-dark btn-tactile inline-flex items-center gap-3 sm:gap-4 px-5 sm:px-6 py-3.5 rounded-full text-[#F5F2EB] cursor-pointer max-w-full"
          >
            <span className="font-serif-editorial text-2xl sm:text-3xl leading-none break-all text-left">
              {ENGINEER_CONTACT.email}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e9e4da] text-[#141416] font-mono-tech text-[10px] font-medium tracking-[0.08em] uppercase shrink-0">
              {copied ? (
                <>
                  <Check className="w-3 h-3" aria-hidden="true" />
                  <span>COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" aria-hidden="true" />
                  <span>COPY</span>
                </>
              )}
            </span>
          </button>

          <a
            href={`mailto:${ENGINEER_CONTACT.email}`}
            aria-label={`Email ${ENGINEER_CONTACT.email}`}
            className="btn-tactile inline-flex items-center gap-2 px-4 py-3.5 rounded-full border border-white/15 bg-white/[0.04] font-mono-tech text-xs text-[#F5F2EB] hover:border-white/35"
          >
            <Mail className="w-4 h-4 text-[var(--accent-bright)]" aria-hidden="true" />
            <span>MAILTO</span>
          </a>

          <a
            href={ENGINEER_CONTACT.resumePdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile inline-flex items-center gap-2 px-5 py-3.5 rounded-full font-mono-tech text-xs font-medium tracking-[0.06em] text-white"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <FileDown className="w-4 h-4" aria-hidden="true" />
            <span>DOWNLOAD RESUME</span>
          </a>
        </div>

        {/* Live Clipboard Status */}
        <div className="mt-3 h-6" aria-live="polite" role="status">
          <AnimatePresence>
            {copied && (
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="inline-block font-mono-tech text-[10px] tracking-[0.12em] uppercase text-emerald-400"
              >
                COPIED TO CLIPBOARD
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Single Tidy Mono Footer Row */}
        <div className="mt-14 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono-tech text-[11px] tracking-[0.08em] text-white/65">
          <p>© 2026 ABHINAV P S · {ENGINEER_CONTACT.location}</p>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2" role="list">
            <li>
              <a
                href={ENGINEER_CONTACT.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GITHUB
              </a>
            </li>
            <li>
              <a
                href={ENGINEER_CONTACT.pitwallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                PITWALL
              </a>
            </li>
            <li>
              <a
                href={ENGINEER_CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LINKEDIN
              </a>
            </li>
            <li>
              <a
                href={ENGINEER_CONTACT.resumePdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                RESUME
              </a>
            </li>
            <li>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-1 text-[var(--accent-bright)] hover:text-white transition-colors"
              >
                <span>BACK TO TOP</span>
                <ArrowUp className="w-3 h-3" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
        {/* Subtle Tonal Oversized ABHINAV Watermark */}
        <div
          aria-hidden="true"
          className="mt-8 -mb-4 sm:-mb-12 select-none pointer-events-none overflow-hidden"
        >
          <p className="font-serif-editorial text-[clamp(2rem,13.2vw,14rem)] leading-[0.85] tracking-[-0.04em] uppercase text-white/[0.06]">
            ABHINAV
          </p>
        </div>
      </div>
    </footer>
  );
}
