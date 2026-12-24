import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE_DATA } from "../data/profile";

const FILTERS = ["All", "Enterprise Platform", "Full Stack App", "Cloud Infra", "Personal OS", "Analytics Tool"];

export const SideProjects: React.FC = () => {
  const [filter, setFilter] = useState<string>("All");

  const visibleProjects =
    filter === "All"
      ? PROFILE_DATA.sideProjects
      : PROFILE_DATA.sideProjects.filter((p) => p.badge === filter);

  return (
    <section id="systems" className="section-band bg-surface/50">
      <div className="editorial-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="kicker">04 — Independent Systems</p>
            <h2 className="section-heading mt-3">
              Things I’ve architected.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] border transition-colors ${
                  filter === item
                    ? "bg-ink text-canvas border-ink"
                    : "border-rule text-ink-secondary hover:border-rule-strong hover:text-ink bg-surface"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-rule">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              className={`border-r border-b border-rule bg-canvas p-7 md:p-9 flex flex-col justify-between transition-colors hover:bg-surface ${
                visibleProjects.length === 1 || (idx === visibleProjects.length - 1 && visibleProjects.length % 2 === 1)
                  ? "md:col-span-2"
                  : ""
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                    {project.badge}
                  </span>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted hover:text-ink transition-colors"
                      aria-label={`View ${project.name} on GitHub`}
                    >
                      Source
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <h3 className="mt-4 font-serif text-[2rem] leading-[1.08] tracking-[-0.015em] text-ink">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-muted">
                  {project.subtitle}
                </p>

                <p className="mt-5 text-[14.5px] leading-[1.68] text-ink-secondary">
                  {project.description}
                </p>

                <div className="mt-5 pl-4 border-l-2 border-accent/60">
                  <p className="kicker mb-1">Problem Solved</p>
                  <p className="text-[13.5px] leading-[1.6] text-ink-secondary">
                    {project.problem}
                  </p>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-rule">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[13px] text-ink-secondary mb-5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent shrink-0" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] text-ink-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
