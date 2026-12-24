import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE_DATA } from "../data/profile";

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section-band">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="kicker">09 — Contact</p>
            <h2 className="mt-4 font-serif text-[3rem] sm:text-[4rem] lg:text-[4.6rem] leading-[0.98] tracking-[-0.025em] text-ink max-w-[14ch]">
              Let’s build something <em className="italic text-accent">resilient.</em>
            </h2>
            <p className="mt-6 text-[1.02rem] leading-[1.7] text-ink-secondary max-w-[52ch]">
              {PROFILE_DATA.personal.availabilityText}. Always glad to talk distributed architecture, Java/Spring modernization, or engineering leadership.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${PROFILE_DATA.personal.email}`}
                className="btn-primary"
              >
                <Mail className="w-4 h-4" />
                <span>Send an email</span>
              </a>

              <button
                id="copy-email-btn"
                type="button"
                onClick={handleCopyEmail}
                className="btn-secondary"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-accent" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border-t border-rule-strong divide-y divide-rule text-sm">
              <div className="py-4 flex items-center justify-between gap-4">
                <span className="kicker">Email</span>
                <a
                  href={`mailto:${PROFILE_DATA.personal.email}`}
                  className="font-mono text-[12.5px] text-ink hover:text-accent transition-colors"
                >
                  {PROFILE_DATA.personal.email}
                </a>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <span className="kicker">GitHub</span>
                <a
                  href={PROFILE_DATA.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[12.5px] text-ink hover:text-accent transition-colors"
                >
                  <span>@dhirajjadhavrao</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <span className="kicker">LinkedIn</span>
                <a
                  href={PROFILE_DATA.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[12.5px] text-ink hover:text-accent transition-colors"
                >
                  <span>in/dhirajjadhavrao</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
