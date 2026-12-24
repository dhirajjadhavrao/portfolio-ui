import React from "react";
import { PROFILE_DATA } from "../data/profile";

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="section-band">
      <div className="editorial-container">
        <div className="mb-14">
          <p className="kicker">05 — Career Chronology</p>
          <h2 className="section-heading mt-3">
            Where I’ve worked.
          </h2>
        </div>

        <div className="border-t border-rule-strong divide-y divide-rule">
          {PROFILE_DATA.experience.map((job) => (
            <article
              key={`${job.company}-${job.period}`}
              className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
            >
              {/* Left Period Column */}
              <div className="lg:col-span-4">
                <div className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink tabular-nums-strict flex items-center gap-2.5">
                  <span>{job.period}</span>
                  {job.current && (
                    <span className="text-[10px] px-2 py-0.5 bg-accent text-accent-ink font-semibold">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-ink-muted">{job.location}</p>
                {job.project && (
                  <p className="mt-3 font-mono text-[11px] text-accent">
                    Engagement: {job.project}
                  </p>
                )}
              </div>

              {/* Right Role & Impact Column */}
              <div className="lg:col-span-8">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="font-serif text-[2rem] leading-[1.08] tracking-[-0.015em] text-ink">
                    {job.company}
                  </h3>
                  <span className="text-sm font-medium text-ink-secondary">
                    {job.role}
                  </span>
                </div>

                <ul className="mt-6 space-y-3.5 text-[15px] leading-[1.68] text-ink-secondary">
                  {job.points.map((point, idx) => (
                    <li key={idx} className="flex gap-3.5">
                      <span
                        className="font-mono text-[11px] text-accent mt-1.5 shrink-0 tabular-nums-strict"
                        aria-hidden="true"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-rule flex flex-wrap gap-x-5 gap-y-1.5">
                  {job.tags.map((tag) => (
                    <span key={tag} className="font-mono text-[11px] text-ink-muted">
                      {tag}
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
