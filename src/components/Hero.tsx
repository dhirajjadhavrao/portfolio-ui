import React, { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Mail, Layers, Server, Workflow, Database } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { PROFILE_DATA } from "../data/profile";

const ARCH_LAYERS = [
  {
    id: "edge",
    index: "01",
    label: "API Gateway & Edge",
    icon: Layers,
    summary: "Dynamic routing, authentication boundaries, and contract-first REST ingress.",
    specs: ["Spring Cloud Gateway", "Spring Security", "Eureka Discovery"],
    metric: "Contract-First",
  },
  {
    id: "core",
    index: "02",
    label: "Core Microservices",
    icon: Server,
    summary: "High-concurrency domain services engineered with modern Java and clean isolation.",
    specs: ["Java 21 / 17", "Spring Boot 3", "Virtual Threads"],
    metric: "−25% Latency",
  },
  {
    id: "async",
    index: "03",
    label: "Async & Event Mesh",
    icon: Workflow,
    summary: "Decoupled background processing for reliable, idempotent enterprise workflows.",
    specs: ["ActiveMQ / JMS", "GCP Pub/Sub", "GCS Pipelines"],
    metric: "Idempotent",
  },
  {
    id: "cloud",
    index: "04",
    label: "Data & Cloud Runtime",
    icon: Database,
    summary: "Multi-tenant persistence and zero-downtime containerized rollouts on GKE.",
    specs: ["PostgreSQL", "GCP (GKE)", "Docker / CI/CD"],
    metric: "99.9% SLA",
  },
];

const HERO_METRICS = [
  { value: "6.6+", label: "Years of Backend Engineering" },
  { value: "15+", label: "Microservices Modernized" },
  { value: "−25%", label: "API Latency Reduced at Nagarro" },
  { value: "99.9%", label: "Production GKE SLA Maintained" },
];

export const Hero: React.FC = () => {
  const [activeLayerId, setActiveLayerId] = useState<string>("core");
  const activeLayer = ARCH_LAYERS.find((l) => l.id === activeLayerId) ?? ARCH_LAYERS[1];

  return (
    <section className="relative overflow-hidden">
      <div className="editorial-container pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 animate-fade-in">
            <p className="kicker mb-6 flex items-center gap-3">
              <span className="inline-block w-6 h-[1px] bg-accent" aria-hidden="true" />
              <span>{PROFILE_DATA.personal.title} · {PROFILE_DATA.personal.company}</span>
            </p>

            <h1 className="font-serif text-[3.25rem] sm:text-[4.4rem] lg:text-[5.2rem] leading-[0.98] tracking-[-0.025em] text-ink max-w-[14ch]">
              Designing distributed systems <em className="italic text-accent">built to endure.</em>
            </h1>

            <p className="mt-7 text-[1.05rem] sm:text-[1.125rem] leading-[1.68] text-ink-secondary max-w-[56ch]">
              {PROFILE_DATA.hero.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a href="#projects" id="hero-view-work" className="btn-primary">
                <span>Selected work</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href={PROFILE_DATA.personal.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-view-resume"
                className="btn-secondary"
              >
                <span>Download CV</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-rule flex flex-wrap items-center justify-between gap-4 max-w-[56ch]">
              <div className="flex items-center gap-5">
                <a
                  href={PROFILE_DATA.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] text-ink-secondary hover:text-ink transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE_DATA.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] text-ink-secondary hover:text-ink transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PROFILE_DATA.personal.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] text-ink-secondary hover:text-ink transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </a>
              </div>

              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                Open to Senior & Architect Roles
              </span>
            </div>
          </div>

          {/* Right Interactive Architecture Blueprint */}
          <div className="lg:col-span-5 animate-fade-in">
            <div className="bg-surface border border-rule-strong">
              <div className="px-5 py-3.5 border-b border-rule flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Reference Architecture
                </span>
                <span className="font-mono text-[11px] text-ink-muted tabular-nums-strict">
                  JAVA 21 · GKE
                </span>
              </div>

              <div className="divide-y divide-rule">
                {ARCH_LAYERS.map((layer) => {
                  const Icon = layer.icon;
                  const isActive = layer.id === activeLayerId;
                  return (
                    <button
                      key={layer.id}
                      id={`arch-layer-${layer.id}`}
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      className={`w-full text-left px-5 py-4 transition-colors flex items-center justify-between gap-4 ${
                        isActive ? "bg-accent-soft" : "hover:bg-subtle/60"
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`font-mono text-[11px] tabular-nums-strict ${
                            isActive ? "text-accent font-semibold" : "text-ink-muted"
                          }`}
                        >
                          {layer.index}
                        </span>
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-accent" : "text-ink-muted"
                          }`}
                        />
                        <span
                          className={`text-sm font-medium truncate ${
                            isActive ? "text-ink" : "text-ink-secondary"
                          }`}
                        >
                          {layer.label}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.08em] shrink-0 ${
                          isActive ? "text-accent font-medium" : "text-ink-muted"
                        }`}
                      >
                        {layer.metric}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active layer detail drawer */}
              <div className="p-5 border-t border-rule bg-subtle/40">
                <p className="text-[13.5px] leading-[1.6] text-ink-secondary">
                  {activeLayer.summary}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5">
                  {activeLayer.specs.map((spec) => (
                    <span
                      key={spec}
                      className="font-mono text-[11px] text-ink border-b border-rule-strong pb-0.5"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Metrics Ledger */}
      <div className="border-t border-rule bg-surface/60">
        <div className="editorial-container grid grid-cols-2 lg:grid-cols-4 divide-x divide-rule">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-7 md:py-8 ${idx === 0 ? "pr-6" : "px-5 md:px-7"} ${
                idx >= 2 ? "border-t border-rule lg:border-t-0" : ""
              }`}
            >
              <div className="font-serif text-[2.4rem] sm:text-[2.9rem] leading-none tracking-[-0.02em] text-ink tabular-nums-strict">
                {metric.value}
              </div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted leading-snug">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
