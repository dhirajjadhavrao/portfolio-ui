import React from "react";
import { PROFILE_DATA } from "../data/profile";

export const CurrentlyBuilding: React.FC = () => {
  return (
    <section className="section-band bg-surface/60">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="kicker">08 — Active Lab</p>
            <h2 className="font-serif text-[2rem] leading-[1.08] tracking-[-0.015em] text-ink mt-2">
              Currently exploring
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 border-t border-rule-strong divide-y sm:divide-y-0 sm:divide-x divide-rule">
            {PROFILE_DATA.currentlyBuilding.map((item, idx) => (
              <div
                key={item.name}
                className={`py-5 sm:py-6 ${
                  idx === 0 ? "sm:pr-6" : idx === 1 ? "sm:px-6" : "sm:pl-6"
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  {item.status}
                </span>
                <p className="mt-2 text-[15px] font-medium text-ink leading-snug">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
