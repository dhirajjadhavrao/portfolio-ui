import React, { useState } from "react";
import { PROFILE_DATA } from "../data/profile";

export const Stack: React.FC = () => {
  const categories = Object.entries(PROFILE_DATA.skills);
  const [selected, setSelected] = useState<string>("ALL");

  const visibleCategories =
    selected === "ALL"
      ? categories
      : categories.filter(([category]) => category === selected);

  return (
    <section id="stack" className="section-band bg-surface/50">
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="kicker">02 — Capabilities</p>
          <h2 className="section-heading mt-3">
            Technologies I work with.
          </h2>
          <p className="mt-4 text-sm leading-[1.65] text-ink-secondary max-w-[34ch]">
            A focused backend and cloud-native toolkit refined across enterprise aviation, banking, and high-throughput e-commerce platforms.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelected("ALL")}
              className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] border transition-colors ${
                selected === "ALL"
                  ? "bg-ink text-canvas border-ink"
                  : "border-rule-strong text-ink-secondary hover:text-ink hover:bg-subtle"
              }`}
            >
              All
            </button>
            {categories.map(([category]) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelected(category)}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] border transition-colors ${
                  selected === category
                    ? "bg-ink text-canvas border-ink"
                    : "border-rule-strong text-ink-secondary hover:text-ink hover:bg-subtle"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-rule-strong divide-y divide-rule">
            {visibleCategories.map(([category, items], idx) => (
              <div
                key={category}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
              >
                <div className="sm:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-accent tabular-nums-strict">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-ink">
                    {category}
                  </span>
                </div>
                <div className="sm:col-span-8 flex flex-wrap gap-x-5 gap-y-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="text-[15px] text-ink-secondary hover:text-ink border-b border-transparent hover:border-accent pb-0.5 transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
