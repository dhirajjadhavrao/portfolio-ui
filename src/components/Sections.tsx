import type { ReactNode } from "react";
import { profile as p } from "../data/profile";

const YEAR = new Date().getFullYear();

function Head({ num, title, aside }: { num: string; title: string; aside?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 px-5 pb-6 pt-14 sm:px-8 sm:pt-20">
      <h2 className="display text-[clamp(48px,8vw,96px)]">
        <span className="mr-4 text-red">{num}</span>
        {title}
      </h2>
      {aside && <div className="kicker max-w-xs pb-3 text-muted">{aside}</div>}
    </div>
  );
}

const TONE: Record<string, string> = {
  yellow: "bg-yellow text-ink",
  red: "bg-red text-paper",
  green: "bg-green text-paper",
  paper: "bg-paper text-ink",
};

export function Work() {
  return (
    <section id="work">
      <Head num="01" title="Selected work" aside="Five platforms, three industries, all still running." />
      <div className="grid gap-[2px] rule border-b-2 bg-ink sm:grid-cols-2 lg:grid-cols-3">
        {p.work.map((w, i) => (
          <article key={w.name} className={`${TONE[w.tone]} flex min-h-[280px] flex-col justify-between p-6 sm:p-8 ${i === 0 ? "lg:col-span-2" : ""}`}>
            <div>
              <div className="flex items-baseline gap-4">
                <span className="display text-[40px] opacity-60">0{i + 1}</span>
                <h3 className="display text-[clamp(32px,4vw,52px)]">{w.name}</h3>
              </div>
              <div className="kicker mt-2 opacity-80">for {w.client}</div>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed">{w.line}</p>
            </div>
            <div className="mt-8 text-[12px] font-semibold uppercase tracking-wider opacity-70">{w.stack}</div>
          </article>
        ))}
        <a
          href={p.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[200px] items-end bg-ink p-6 text-paper hover:text-red sm:p-8"
        >
          <span className="display text-[clamp(32px,4vw,52px)]">More on GitHub <span className="inline-block transition-transform group-hover:translate-x-2">→</span></span>
        </a>
      </div>
    </section>
  );
}

export function Numbers() {
  return (
    <section className="grid rule border-b-2 sm:grid-cols-2 lg:grid-cols-4">
      {p.numbers.map((x, i) => (
        <div key={x.l} className={`px-5 py-8 sm:px-8 ${i < 3 ? "border-ink sm:border-r-2" : ""} ${i < 2 ? "border-b-2 lg:border-b-0" : ""}`}>
          <div className="display text-[clamp(56px,7vw,88px)]">{x.n}</div>
          <div className="mt-2 max-w-[220px] text-[13px] leading-snug text-muted">{x.l}</div>
        </div>
      ))}
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience">
      <Head num="02" title="Experience" aside={p.education} />
      <ol className="rule border-b-2">
        {p.experience.map((e) => (
          <li key={e.years + e.role} className="grid gap-x-8 gap-y-2 border-t-2 border-ink px-5 py-7 first:border-t-0 sm:px-8 md:grid-cols-[200px_260px_1fr]">
            <div className="display text-[clamp(36px,4vw,52px)] leading-none">{e.years}</div>
            <div>
              <div className="text-lg font-bold">{e.company}</div>
              <div className="text-[14px] text-muted">{e.role}</div>
            </div>
            <p className="max-w-xl text-[15px] leading-relaxed">{e.note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="grid lg:grid-cols-[1fr_2fr]">
      <div className="px-5 pb-6 pt-14 sm:px-8 sm:pt-20">
        <h2 className="display text-[clamp(48px,8vw,96px)]">
          <span className="mr-4 text-red">03</span>Side<br className="hidden lg:block" /> projects
        </h2>
        <p className="kicker mt-4 max-w-xs text-muted">Built on evenings, used in daylight.</p>
      </div>
      <ul className="rule lg:border-t-0 lg:pt-20">
        {p.projects.map((pr) => (
          <li key={pr.name} className="border-b-2 border-ink px-5 py-6 sm:px-8">
            <a href={pr.url} target="_blank" rel="noopener noreferrer" className="group flex items-baseline justify-between gap-6">
              <span>
                <span className="text-xl font-bold group-hover:text-red">{pr.name}</span>
                <span className="mt-1 block text-[15px] text-muted">{pr.line}</span>
              </span>
              <span className="display text-3xl transition-transform group-hover:translate-x-1">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Toolbox() {
  return (
    <section id="toolbox" className="bg-ink text-paper">
      <div className="px-5 pb-8 pt-14 sm:px-8 sm:pt-20">
        <h2 className="display text-[clamp(48px,8vw,96px)]">
          <span className="mr-4 text-red">04</span>Toolbox
        </h2>
      </div>
      <dl className="grid gap-x-8 gap-y-8 px-5 pb-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        {p.toolbox.map((t) => (
          <div key={t.k} className="border-t border-paper/30 pt-4">
            <dt className="kicker text-red">{t.k}</dt>
            <dd className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[15px] font-medium">
              {t.v.map((v) => (
                <span key={v}>{v}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Writing() {
  return (
    <section id="writing">
      <Head num="05" title="Writing" aside="Testing, Linux and C++ — notes written for the next person stuck on the same thing." />
      <ul className="rule border-b-2">
        {p.writing.map((a) => (
          <li key={a.url} className="border-t-2 border-ink first:border-t-0">
            <a href={a.url} target="_blank" rel="noopener noreferrer" className="group grid items-baseline gap-x-8 gap-y-1 px-5 py-6 sm:px-8 md:grid-cols-[120px_1fr_auto]">
              <span className="display text-3xl text-muted">{a.year}</span>
              <span className="text-xl font-bold group-hover:text-red">{a.title}</span>
              <span className="kicker text-muted">{a.where} ↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="bg-red px-5 py-16 text-paper sm:px-8 sm:py-24">
      <div className="kicker">{p.available}</div>
      <a href={`mailto:${p.email}`} className="display mt-4 block text-[clamp(56px,11vw,160px)] hover:text-ink">
        Let's talk →
      </a>
      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-6 border-t-2 border-paper pt-6 text-[15px] font-semibold">
        <a className="link decoration-paper" href={`mailto:${p.email}`}>{p.email}</a>
        <span className="kicker">{p.openTo}</span>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 px-5 py-6 text-[12px] font-semibold uppercase tracking-wider text-muted sm:px-8">
      <span>© {YEAR} {p.first} {p.last}</span>
      <span className="flex gap-5">
        <a className="hover:text-red" href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a className="hover:text-red" href={p.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="hover:text-red" href={p.resume} target="_blank" rel="noopener noreferrer">Resume</a>
        <a className="hover:text-red" href="#top">Top ↑</a>
      </span>
    </footer>
  );
}
