import React from "react";
import { ArrowUpRight, Award } from "lucide-react";
import { PROFILE_DATA } from "../data/profile";

export const Writing: React.FC = () => {
  return (
    <section id="writing" className="section-band">
      <div className="editorial-container">
        {/* Technical Writing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="kicker">07 — Writing & Credentials</p>
            <h2 className="section-heading mt-3">
              Engineering notes & certifications.
            </h2>
            <p className="mt-4 text-sm leading-[1.65] text-ink-secondary max-w-[34ch]">
              Published technical articles alongside continuous learning in Spring Boot 3 and AI-augmented engineering workflows.
            </p>
          </div>

          <div className="lg:col-span-8">
            <p className="kicker mb-4">Published Articles</p>
            <div className="border-t border-rule-strong divide-y divide-rule">
              {PROFILE_DATA.articles.map((article) => (
                <a
                  key={article.url}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block py-6 hover:bg-surface/80 -mx-3 px-3 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                    <span>
                      {article.publisher} · {article.date}
                    </span>
                    <span className="flex items-center gap-2 text-accent">
                      <span>{article.category}</span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-start justify-between gap-4">
                    <h3 className="text-[1.15rem] sm:text-[1.28rem] font-semibold tracking-[-0.015em] text-ink group-hover:text-accent transition-colors">
                      {article.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <p className="mt-2 text-[14px] leading-[1.65] text-ink-secondary max-w-[64ch]">
                    {article.desc}
                  </p>
                </a>
              ))}
            </div>

            {/* Certifications Ledger (previously hidden data in profile.ts) */}
            <div className="mt-14 pt-8 border-t border-rule">
              <div className="flex items-center gap-2 kicker mb-5">
                <Award className="w-3.5 h-3.5 text-accent" />
                <span>Certifications</span>
              </div>
              <div className="border-t border-rule divide-y divide-rule">
                {PROFILE_DATA.certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5"
                  >
                    <div>
                      <h4 className="text-[14.5px] font-medium text-ink">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-ink-muted mt-0.5">{cert.issuer}</p>
                    </div>
                    <span className="font-mono text-[11px] text-ink-muted tabular-nums-strict shrink-0">
                      {cert.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
