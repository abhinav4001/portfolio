import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import "./frost.css";

interface SelectedWorksProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function SelectedWorks({ onOpenProject }: SelectedWorksProps) {
  const pitwall = PROJECTS[0];
  const restProjects = PROJECTS.slice(1);

  return (
    <section
      id="work"
      aria-labelledby="selected-works-heading"
      className="scroll-mt-28 py-20 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[var(--hairline)]"
      style={{ backgroundColor: "var(--bg-canvas)", color: "var(--ink)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Clean Editorial Section Header */}
        <div className="mb-12 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2
            id="selected-works-heading"
            className="font-serif-editorial text-[clamp(2.1rem,8.5vw,3.75rem)] leading-[0.95] tracking-[-0.03em] uppercase text-[var(--ink)] [text-wrap:balance]"
          >
            Projects
          </h2>
          <p className="lede-pretty text-sm sm:text-base text-[var(--ink-muted)] sm:text-right">
            Full-stack telemetry, explainable clinical AI, and real-time computer vision.
          </p>
        </div>

        <div className="space-y-10 sm:space-y-12">
          {/* Card 1: PitWall (Full-bleed image inside single frosted frame) */}
          {pitwall && (
            <article className="work-card liquid-frost overflow-hidden">
              <div className="px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)]">
                <span className="font-mono-tech text-[11px] tracking-[0.1em] uppercase text-[var(--accent-bright)] font-medium">
                  01 / F1 RACE STRATEGY &amp; TELEMETRY
                </span>
                <span className="font-mono-tech text-[11px] tracking-[0.06em] text-[var(--ink-muted)]">
                  {pitwall.coreStack.slice(0, 5).join(" · ")}
                </span>
              </div>

              <div className="relative bg-[#0c0c0b] overflow-hidden border-b border-[var(--hairline)]">
                <img
                  src={pitwall.image}
                  alt={pitwall.imageAlt}
                  width={pitwall.imageWidth}
                  height={pitwall.imageHeight}
                  loading="lazy"
                  decoding="async"
                  className="work-image w-full aspect-[16/9] object-cover"
                />

                {pitwall.secondaryImage && (
                  <div className="hidden md:block absolute right-5 bottom-5 w-56 rounded-lg border border-white/15 bg-black/85 p-1 shadow-xl">
                    <img
                      src={pitwall.secondaryImage}
                      alt="PitWall tyre degradation and lap telemetry view"
                      width={pitwall.secondaryImageWidth}
                      height={pitwall.secondaryImageHeight}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[16/10] object-cover rounded-[4px]"
                    />
                  </div>
                )}
              </div>

              <div className="px-5 sm:px-7 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[var(--ink)]">
                    {pitwall.title}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base text-[var(--ink-muted)]">
                    {pitwall.shortDescriptor}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {pitwall.links.live && (
                    <a
                      href={pitwall.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 rounded-md font-mono-tech text-xs font-medium tracking-[0.06em] text-white"
                      style={{ backgroundColor: "var(--accent)" }}
                    >
                      <span>LIVE SITE</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenProject(pitwall)}
                    className="btn-tactile inline-flex items-center gap-2.5 px-4 py-2.5 rounded-md bg-[var(--ink)] text-[#0c0c0b] font-mono-tech text-xs font-medium tracking-[0.06em] cursor-pointer"
                  >
                    <span>VIEW CASE STUDY</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  </button>
                  {pitwall.links.github && (
                    <a
                      href={pitwall.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open PitWall on GitHub"
                      className="btn-tactile inline-flex items-center justify-center w-10 h-10 rounded-md border border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--ink)]"
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          )}

          {/* Cards 2 & 3: AEVORIX & AI Traffic Sign Detection */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
            {restProjects.map((project) => (
              <article
                key={project.id}
                className="work-card liquid-frost overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--hairline)] bg-[#0c0c0b]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="work-image w-full h-full object-cover"
                  />
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[var(--ink)]">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-[var(--ink-muted)]">
                      {project.shortDescriptor}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-[10px] tracking-[0.06em] uppercase text-[var(--ink-muted)]">
                      <span>{project.year}</span>
                      <span>·</span>
                      <span>{project.coreStack.slice(0, 3).join(" / ")}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-tactile inline-flex items-center gap-1.5 px-3 py-2 rounded-md font-mono-tech text-[11px] font-medium tracking-[0.06em] text-white"
                          style={{ backgroundColor: "var(--accent)" }}
                        >
                          <span>LIVE</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="btn-tactile inline-flex items-center gap-2 pl-3.5 pr-2 py-2 rounded-md border border-[var(--hairline)] bg-white/[0.04] font-mono-tech text-[11px] tracking-[0.06em] text-[var(--ink)] cursor-pointer hover:border-[var(--ink)]"
                      >
                        <span>CASE STUDY</span>
                        <span
                          className="inline-flex items-center justify-center w-5 h-5 rounded-[3px] text-white"
                          style={{ backgroundColor: "var(--accent)" }}
                          aria-hidden="true"
                        >
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </button>

                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} on GitHub`}
                          className="btn-tactile inline-flex items-center justify-center w-9 h-9 rounded-md border border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--ink)]"
                        >
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
