import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface Venture {
  name: string;
  description: string;
  status: "Current" | "Acquired" | "Shut Down";
  year: string;
  role: string;
  stats?: string;
}

const VENTURES: Venture[] = [
  {
    name: "Nexus AI",
    description: "Automating founder workflows with serverless multi-agent pipelines.",
    status: "Current",
    year: "2024 — PRESENT",
    role: "FOUNDER & CTO",
    stats: "Currently scale testing",
  },
  {
    name: "DataPulse",
    description: "Real-time analytics engine for scale-stage product teams.",
    status: "Acquired",
    year: "2021 — 2023",
    role: "CO-FOUNDER & CEO",
    stats: "Acquired by AnalyticsCorp",
  },
  {
    name: "Meridian",
    description: "Decentralized developer tooling built on IPFS.",
    status: "Shut Down",
    year: "2020 — 2021",
    role: "FOUNDER",
    stats: "Post-mortem published on X",
  },
  {
    name: "Stackr",
    description: "No-code deployment manager for Kubernetes clusters.",
    status: "Acquired",
    year: "2018 — 2020",
    role: "FOUNDER & CEO",
    stats: "Acquired by CloudHost Inc.",
  },
];

export default function Ventures() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const title = sectionRef.current?.querySelector(".ventures-title");
      if (title) {
        gsap.fromTo(
          title,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: title,
              start: "top 85%",
            },
          }
        );
      }

      const cards = sectionRef.current?.querySelectorAll(".venture-card");
      if (cards && cards.length > 0) {
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 60 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getStatusStyle = (status: Venture["status"]) => {
    switch (status) {
      case "Current":
        return "border-brand-accent/40 text-brand-accent bg-brand-accent/5";
      case "Acquired":
        return "border-emerald-500/30 text-emerald-400 bg-emerald-500/5";
      case "Shut Down":
        return "border-neutral-800 text-neutral-500 bg-neutral-900/20";
    }
  };

  return (
    <section
      id="ventures"
      ref={sectionRef}
      className="relative w-full py-24 px-6 md:px-24 border-b border-brand-grid overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="ventures-title mb-16 font-mono text-[11px] tracking-widest text-brand-text/50 flex items-center gap-4">
          <span>02 / VENTURES</span>
          <div className="h-[1px] flex-grow bg-brand-grid" />
          <span>PORTFOLIO TIMELINE</span>
        </div>

        {/* Ventures Vertical Stack */}
        <div className="flex flex-col">
          {VENTURES.map((venture, index) => (
            <div
              key={venture.name}
              className="venture-card group relative py-12 border-b border-brand-grid/60 last:border-b-0 flex flex-col md:flex-row md:items-start gap-8"
            >
              {/* Left Column: Timeline details & status */}
              <div className="w-full md:w-1/4 flex flex-row md:flex-col justify-between md:justify-start gap-4 font-mono">
                <span className="text-xs text-brand-text/40 tracking-wider">
                  {venture.year}
                </span>
                <div className="flex flex-col gap-1 items-start">
                  <span className="text-[10px] text-brand-text/30 tracking-widest uppercase">
                    {venture.role}
                  </span>
                  {venture.stats && (
                    <span className="text-[9px] text-brand-text/50 tracking-wide mt-1 hidden md:block">
                      {venture.stats}
                    </span>
                  )}
                </div>
              </div>

              {/* Right Column: Venture Identity & Description */}
              <div className="w-full md:w-3/4 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <h3 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl text-brand-text tracking-tight transition-all duration-300 group-hover:text-brand-accent">
                    {venture.name}
                  </h3>
                  <span
                    className={`inline-block px-3 py-1 font-mono text-[10px] tracking-widest uppercase border ${getStatusStyle(
                      venture.status
                    )}`}
                  >
                    {venture.status}
                  </span>
                </div>

                <p className="font-sans text-brand-text/70 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
                  {venture.description}
                </p>
              </div>

              {/* Horizontal hover border highlight line */}
              <div className="absolute left-0 right-0 bottom-0 h-[1px] bg-brand-accent/0 group-hover:bg-brand-accent/25 transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
