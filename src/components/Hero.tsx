import { useState } from "react";
import { NAV, profile as p } from "../data/profile";

const YEAR = new Date().getFullYear();

export function TopBar() {
  return (
    <div className="rule border-t-0 border-b-2 px-5 py-4 sm:px-8">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <a href="#top" className="kicker">
          {p.first} {p.last}
        </a>
        <nav aria-label="Primary" className="order-3 flex w-full flex-wrap gap-x-5 gap-y-1 sm:order-none sm:w-auto">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="kicker hover:text-red">
              {n.label}
            </a>
          ))}
        </nav>
        <span className="kicker text-muted">{p.city} — {YEAR}</span>
      </div>
    </div>
  );
}

function Photo() {
  const [ok, setOk] = useState(true);
  return (
    <div className="relative min-h-[320px] overflow-hidden bg-green lg:min-h-0">
      {ok ? (
        <img src={p.photo} alt={`${p.first} ${p.last}`} className="absolute inset-0 h-full w-full object-cover" onError={() => setOk(false)} />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ backgroundImage: "repeating-linear-gradient(45deg,#1b4332 0 18px,#2d6a4f 18px 36px)" }}
        />
      )}
      <div className="absolute left-5 bottom-5 flex items-center gap-2 bg-paper px-4 py-2.5 text-[13px] font-semibold">
        <span className="h-2 w-2 bg-red" />
        {p.available}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="grid lg:min-h-[640px] lg:grid-cols-[1.15fr_1fr]">
      <div className="px-5 py-10 sm:px-8 sm:py-14 lg:pr-12">
        <h1 className="display text-[clamp(72px,16vw,176px)]">
          {p.first}
          <br />
          {p.last.slice(0, 5)}
          <span className="text-red">{p.last.slice(5, 6)}</span>
          {p.last.slice(6)}
        </h1>
        <p className="mt-8 max-w-[440px] text-[17px] leading-relaxed sm:text-lg">{p.intro}</p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[14px] font-semibold">
          <a className="link" href={`mailto:${p.email}`}>{p.email}</a>
          <a className="link" href={p.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a className="link" href={p.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="link" href={p.resume} target="_blank" rel="noopener noreferrer">Resume ↗</a>
        </div>
      </div>
      <Photo />
    </section>
  );
}

export function Marquee() {
  const items = [...p.clients, ...p.clients];
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-ink py-3 text-paper" aria-label="Clients and employers">
      <div className="flex w-max animate-marquee">
        {items.map((c, i) => (
          <span key={i} className="display flex items-center gap-10 pr-10 text-[clamp(28px,4vw,44px)]">
            {c}
            <span className="text-red" aria-hidden>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
