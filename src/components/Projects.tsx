import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { PROFILE_DATA } from "../data/profile";

export const Projects: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>(PROFILE_DATA.featuredProjects[0].id);

  return (
    <section id="projects" className="section-band">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="kicker">03 — Selected Enterprise Work</p>
            <h2 className="section-heading mt-3">
              Production systems shipped for global brands.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-ink-secondary max-w-[42ch] lg:ml-auto">
              Select any engagement below to inspect its architectural summary, domain focus, and core stack.
            </p>
          </div>
        </div>

        <div className="border-t border-rule-strong divide-y divide-rule">
          {PROFILE_DATA.featuredProjects.map((project, index) => {
            const isExpanded = expandedId === project.id;
            const num = String(index + 1).padStart(2, "0");

            return (
              <article key={project.id} className="transition-colors">
                <button
                  id={`project-toggle-${project.id}`}
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? "" : project.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-left py-7 md:py-8 grid grid-cols-12 gap-4 items-center group hover:bg-surface/70 -mx-3 px-3 transition-colors"
                >
                  <span className="col-span-2 sm:col-span-1 font-serif text-[1.6rem] sm:text-[1.9rem] leading-none text-ink-muted group-hover:text-accent transition-colors tabular-nums-strict">
                    {num}
                  </span>

                  <div className="col-span-8 sm:col-span-7 md:col-span-6">
                    <h3 className="text-[1.2rem] sm:text-[1.45rem] font-semibold tracking-[-0.015em] text-ink group-hover:text-accent transition-colors">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm text-ink-secondary">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="hidden md:block md:col-span-4 text-right">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted border border-rule px-2.5 py-1 bg-surface">
                      {project.highlight}
                    </span>
                  </div>

                  <div className="col-span-2 sm:col-span-4 md:col-span-1 flex justify-end text-ink-muted group-hover:text-ink">
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="pb-9 pt-2 grid grid-cols-12 gap-4 animate-fade-in">
                    <div className="hidden sm:block sm:col-span-1" />
                    <div className="col-span-12 sm:col-span-11 grid grid-cols-1 lg:grid-cols-12 gap-8 pt-5 border-t border-rule/70">
                      <div className="lg:col-span-7">
                        <p className="kicker mb-2">Overview</p>
                        <p className="text-[15px] leading-[1.72] text-ink-secondary max-w-[62ch]">
                          {project.desc}
                        </p>
                        {project.metrics && (
                          <p className="mt-4 font-mono text-[12px] text-accent">
                            {project.metrics}
                          </p>
                        )}
                      </div>
                      <div className="lg:col-span-5">
                        <p className="kicker mb-3">Technology Stack</p>
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((item) => (
                            <span
                              key={item}
                              className="font-mono text-[11.5px] px-2.5 py-1 bg-subtle text-ink border border-rule"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
