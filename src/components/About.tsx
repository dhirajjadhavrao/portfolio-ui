import React from "react";
import { GraduationCap, MapPin, Briefcase } from "lucide-react";
import { PROFILE_DATA } from "../data/profile";

export const About: React.FC = () => {
  return (
    <section id="about" className="section-band">
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Sticky Section Rail */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <p className="kicker">01 — Profile</p>
            <h2 className="section-heading mt-3">
              {PROFILE_DATA.about.heading}
            </h2>
            <div className="mt-8 space-y-3 border-t border-rule pt-6 text-sm text-ink-secondary">
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-4 h-4 text-accent shrink-0" />
                <span>{PROFILE_DATA.personal.title}, {PROFILE_DATA.personal.company}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <span>{PROFILE_DATA.personal.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Editorial Content */}
        <div className="lg:col-span-8">
          <div className="space-y-5 text-[1.03rem] leading-[1.76] text-ink-secondary max-w-[66ch]">
            {PROFILE_DATA.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "first-letter:font-serif first-letter:text-[3.4rem] first-letter:leading-[0.82] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-ink"
                    : ""
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Education Ledger */}
          <div className="mt-14 pt-8 border-t border-rule">
            <div className="flex items-center gap-2 kicker mb-6">
              <GraduationCap className="w-3.5 h-3.5 text-accent" />
              <span>Academic Background</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              {PROFILE_DATA.about.education.map((edu) => (
                <div key={edu.degree} className="border-t border-rule-strong pt-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[15px] font-semibold text-ink">{edu.degree}</h3>
                    <span className="font-mono text-[11px] text-ink-muted tabular-nums-strict shrink-0">
                      {edu.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-ink-secondary">{edu.institution}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-muted">{edu.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
