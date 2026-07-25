import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Now() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const title = sectionRef.current?.querySelector(".now-title");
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

      const elements = sectionRef.current?.querySelectorAll(".now-reveal");
      if (elements && elements.length > 0) {
        gsap.fromTo(
          elements,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="now"
      ref={sectionRef}
      className="relative w-full py-24 px-6 md:px-24 border-b border-brand-grid overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="now-title mb-16 font-mono text-[11px] tracking-widest text-brand-text/50 flex items-center gap-4">
          <span>04 / NOW</span>
          <div className="h-[1px] flex-grow bg-brand-grid" />
          <span>CURRENT FOCUS & ENDEAVORS</span>
        </div>

        {/* Minimal Direct Text Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-4">
          {/* Item 1 */}
          <div className="now-reveal flex flex-col gap-4 border-l border-brand-accent/20 pl-6 py-2">
            <div className="font-mono text-[10px] text-brand-accent tracking-widest uppercase">
              [ACTIVE DEVELOPMENT]
            </div>
            <h3 className="font-display font-medium text-2xl text-brand-text tracking-tight">
              Building Nexus AI
            </h3>
            <p className="font-sans text-brand-text/60 text-sm leading-relaxed font-light">
              Crafting autonomous multi-agent systems designed to run workflows
              and replace legacy software layers. Moving quickly.
            </p>
          </div>

          {/* Item 2 */}
          <div className="now-reveal flex flex-col gap-4 border-l border-brand-grid pl-6 py-2">
            <div className="font-mono text-[10px] text-brand-text/40 tracking-widest uppercase">
              [CONTENT & IDEAS]
            </div>
            <h3 className="font-display font-medium text-2xl text-brand-text tracking-tight">
              Writing Weekly
            </h3>
            <p className="font-sans text-brand-text/60 text-sm leading-relaxed font-light">
              Distilling lessons on serverless scaling, technical debt, and
              founder reality checks. Read by thousands of direct engineers and builders.
            </p>
          </div>

          {/* Item 3 */}
          <div className="now-reveal flex flex-col gap-4 border-l border-brand-grid pl-6 py-2">
            <div className="font-mono text-[10px] text-brand-text/40 tracking-widest uppercase">
              [ADVISING & SANITY CHECKS]
            </div>
            <h3 className="font-display font-medium text-2xl text-brand-text tracking-tight">
              Founder Advisory
            </h3>
            <p className="font-sans text-brand-text/60 text-sm leading-relaxed font-light">
              Taking exactly 2 deep-dive calls a month with high-agency teams.
              Strictly filters on zero-bullshit execution and hard technical solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
