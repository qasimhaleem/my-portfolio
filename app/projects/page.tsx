import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ADDITIONAL_WORK, PROJECTS } from "@/data/portfolio";
import { ProjectExplorer } from "@/components/portfolio/ProjectExplorer";
import { Launch3DButton } from "@/components/portfolio/Launch3DButton";
import { SpotlightCard } from "@/components/portfolio/SpotlightCard";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore production digital platforms delivered by Muhammad Qasim: AeroDesk, ATV Roatan, KissanMandi, Numetrical UK, Khadija Boutique, Qayam, FINDiT, and AI Chatbot.",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-16">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
            Production Portfolio · {PROJECTS.length} Flagship Platforms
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

      {/* Additional Selected Work from CV */}
      <section className="pt-12 border-t border-[var(--outline)] space-y-8">
        <div className="space-y-2" data-r="">
          <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--cyan)]">
            Additional Selected Work
          </span>
          <h2 className="font-editorial text-4xl font-semibold text-[var(--ink)]">
            Operations Suites, Dashboards &amp; Specifications.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-stagger-group="">
          {ADDITIONAL_WORK.map((item) => (
            <SpotlightCard key={item.title} data-stagger-item="" className="rounded-2xl p-6">
              <div className="flex flex-col justify-between h-full gap-4">
                <div className="space-y-2">
                  <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--primary)]">
                    {item.tag}
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{item.summary}</p>
                </div>
                <div className="pt-3 border-t border-[var(--outline)]">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--primary)] hover:underline"
                  >
                    {item.linkLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  );
}
