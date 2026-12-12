import { HalftoneWordmarkHero } from "@/components/ui/halftone-wordmark-hero";
import { ENGINEER_CONTACT } from "@/data/portfolio";

export function EditorialHero() {
  const handleScrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#work");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      aria-label="Abhinav P S editorial hero"
      className="relative w-full min-h-[78svh] sm:min-h-[100svh] flex flex-col justify-between overflow-hidden pt-24 sm:pt-32 pb-6 border-b border-[var(--hairline)]"
      style={{ backgroundColor: "#0c0c0b", color: "var(--ink)" }}
    >
      {/* Curated Editorial Top Bar */}
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pb-5 border-b border-[var(--hairline)] items-end">
          <div className="sm:col-span-7">
            <p className="text-base sm:text-lg font-semibold tracking-[-0.015em] text-[var(--ink)]">
              {ENGINEER_CONTACT.name}
            </p>
            <p className="mt-0.5 text-sm text-[var(--ink-muted)]">
              Full-Stack &amp; AI Engineer · {ENGINEER_CONTACT.location}
            </p>
          </div>

          <div className="sm:col-span-5 flex flex-wrap items-center sm:justify-end gap-x-7 gap-y-2 text-sm font-medium tracking-[-0.01em]">
            <a
              href="#work"
              onClick={handleScrollToWork}
              className="text-[var(--ink)] opacity-85 hover:opacity-100 hover:text-[var(--accent-bright)] transition-colors"
            >
              Projects ↓
            </a>
            <a
              href={ENGINEER_CONTACT.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--ink)] opacity-85 hover:opacity-100 hover:text-[var(--accent-bright)] transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={ENGINEER_CONTACT.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--ink)] opacity-85 hover:opacity-100 hover:text-[var(--accent-bright)] transition-colors"
            >
              Resume ↗
            </a>
          </div>
        </div>
      </div>

      {/* Centered Full-Width Monumental Halftone Wordmark */}
      <div className="flex-1 flex items-center w-full px-2 sm:px-4 py-4">
        <HalftoneWordmarkHero
          wordmark="Abhinav"
          palette={{
            background: "#0c0c0b",
            ink: "#e9e4da",
            warm: "#ef3b43",
          }}
          dotGap={7}
          radius={120}
          crop={0.03}
          grain={0.35}
          fontWeight={700}
          height="clamp(170px, 44svh, 540px)"
        />
      </div>
    </section>
  );
}
