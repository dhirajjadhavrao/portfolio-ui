import React, { useState, useEffect } from "react";
import { Sun, Moon, ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE_DATA } from "../data/profile";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

const NAV_LINKS = [
  { href: "#about", label: "Profile" },
  { href: "#projects", label: "Work" },
  { href: "#systems", label: "Systems" },
  { href: "#experience", label: "Experience" },
  { href: "#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
];

export const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [puneTime, setPuneTime] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setPuneTime(formatted);
      } catch {
        setPuneTime("");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 border-b ${
        scrolled
          ? "bg-canvas/92 backdrop-blur-md border-rule"
          : "bg-canvas border-rule/60"
      }`}
    >
      <div className="editorial-container h-16 flex items-center justify-between gap-6">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-3 group shrink-0"
          aria-label="Dhiraj Jadhavrao home"
        >
          <span className="font-mono text-xs font-semibold tracking-tight w-7 h-7 flex items-center justify-center border border-rule-strong bg-surface text-ink group-hover:bg-ink group-hover:text-canvas transition-colors">
            {PROFILE_DATA.personal.monogram}
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-[-0.01em] text-ink">
              {PROFILE_DATA.personal.name}
            </span>
            <span className="hidden sm:inline font-mono text-[10px] tracking-[0.08em] text-ink-muted uppercase mt-0.5 tabular-nums-strict">
              Pune, IN{puneTime ? ` · ${puneTime} IST` : ""}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-ink hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            id="theme-toggle"
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
            title={darkMode ? "Switch to light theme" : "Switch to dark theme"}
            className="w-9 h-9 flex items-center justify-center border border-rule hover:border-rule-strong bg-surface text-ink-secondary hover:text-ink transition-colors"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            id="nav-resume-link"
            href={PROFILE_DATA.personal.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 h-9 text-[12px] font-mono uppercase tracking-[0.08em] bg-ink text-canvas hover:bg-accent hover:text-accent-ink transition-colors"
          >
            Resume
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="lg:hidden w-9 h-9 flex items-center justify-center border border-rule bg-surface text-ink"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-rule bg-surface">
          <nav className="editorial-container py-4 flex flex-col divide-y divide-rule">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-ink hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE_DATA.personal.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="py-3 flex items-center justify-between text-sm font-mono uppercase tracking-[0.08em] text-accent"
            >
              <span>Download Resume</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
