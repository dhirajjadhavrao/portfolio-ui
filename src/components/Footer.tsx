import React from "react";
import { ArrowUp } from "lucide-react";
import { PROFILE_DATA } from "../data/profile";

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-rule bg-surface/60">
      <div className="editorial-container py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] font-mono text-ink-muted">
        <p>
          © {CURRENT_YEAR} {PROFILE_DATA.personal.name} · Built with precision in Pune, India.
        </p>
        <div className="flex items-center gap-6">
          <a
            href={PROFILE_DATA.personal.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors uppercase tracking-[0.08em]"
          >
            Resume
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-1 hover:text-ink transition-colors uppercase tracking-[0.08em]"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
