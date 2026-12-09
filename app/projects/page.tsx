import type { Metadata } from "next";
import { PROJECTS } from "@/data/portfolio";
import { ProjectExplorer } from "@/components/portfolio/ProjectExplorer";
import { Launch3DButton } from "@/components/portfolio/Launch3DButton";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore production digital platforms delivered by Muhammad Qasim: AeroDesk, ATV Roatan, KissanMandi, Numetrical UK, Khadija Boutique, Qayam, FINDiT, and Smart AI Assistant.",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-12">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
            Production Portfolio · {PROJECTS.length} Platforms
          </span>
          <h1 className="font-editorial text-5xl sm:text-6xl font-semibold tracking-tight text-[var(--ink)]">
            Projects &amp; Case Studies.
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Live client platforms, B2B aviation portals, global multi-provider commerce engines,
            real-time marketplaces, and intelligent customer assistants shipped into production.
          </p>
        </div>
        <Launch3DButton label="Explore in 3D Showcase →" />
      </header>

      <ProjectExplorer />
    </div>
  );
}
