import React from "react";
import { PROFILE_DATA } from "../data/profile";

export const Principles: React.FC = () => {
  return (
    <section id="principles" className="section-band bg-surface/50">
      <div className="editorial-container">
        <div className="mb-14">
          <p className="kicker">06 — Engineering Ethos</p>
          <h2 className="section-heading mt-3">
            How I think about systems.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-rule-strong divide-y md:divide-y-0 md:divide-x divide-rule">
          {PROFILE_DATA.principles.map((item, idx) => (
            <div
              key={item.num}
              className={`py-8 md:py-10 ${
                idx === 0
                  ? "md:pr-8 lg:pr-10"
                  : idx === 1
                  ? "md:px-8 lg:px-10"
                  : "md:pl-8 lg:pl-10"
              }`}
            >
              <span className="font-serif italic text-[2.6rem] leading-none text-accent tabular-nums-strict">
                {item.num}
              </span>
              <h3 className="mt-5 text-[1.25rem] font-semibold tracking-[-0.015em] leading-[1.3] text-ink">
                {item.title}
              </h3>
              <p className="mt-3.5 text-[14.5px] leading-[1.7] text-ink-secondary">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
