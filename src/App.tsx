import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { AboutSection } from "@/components/AboutSection";
import { CaseStudySheet } from "@/components/CaseStudySheet";
import { CredentialsSection } from "@/components/CredentialsSection";
import { EditorialFooter } from "@/components/EditorialFooter";
import { EditorialHero } from "@/components/EditorialHero";
import { FloatingNav } from "@/components/FloatingNav";
import { SelectedWorks } from "@/components/SelectedWorks";
import type { ProjectItem } from "@/data/portfolio";

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.scrollTo(0, { immediate: true });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject || menuOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject, menuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[var(--accent)] focus:text-white focus:font-mono-tech focus:text-xs"
        >
          Skip to main content
        </a>

        <FloatingNav onOpenProject={setSelectedProject} onMenuOpenChange={setMenuOpen} />

        <main id="main-content" className="flex-1">
          <EditorialHero />
          <AboutSection />
          <SelectedWorks onOpenProject={setSelectedProject} />
          <CredentialsSection />
        </main>

        <EditorialFooter />

        <CaseStudySheet
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
