import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Connect() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const title = sectionRef.current?.querySelector(".connect-title");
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

      const content = sectionRef.current?.querySelector(".connect-content");
      if (content) {
        gsap.fromTo(
          content,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: content,
              start: "top 80%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="connect"
      ref={sectionRef}
      className="relative w-full min-h-[80vh] flex flex-col justify-between px-6 md:px-24 py-24 overflow-hidden bg-[#050505]/50"
    >
      {/* Section Header */}
      <div className="connect-title max-w-5xl mx-auto w-full font-mono text-[11px] tracking-widest text-brand-text/50 flex items-center gap-4 mb-16">
        <span>05 / CONNECT</span>
        <div className="h-[1px] flex-grow bg-brand-grid" />
        <span>DIRECT COMMUNICATE</span>
      </div>

      {/* Main Connection Statement */}
      <div className="connect-content max-w-5xl mx-auto w-full my-auto flex flex-col gap-12 items-start">
        <h2 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-brand-text tracking-tight leading-[1.15] max-w-3xl">
          If you're building something real, let's talk.
        </h2>

        {/* Action Button & Handles */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-8 w-full mt-4">
          <a
            href="mailto:aryan@nexusai.com?subject=Building%20something%20real"
            className="group relative px-8 py-5 border border-brand-text font-mono text-xs tracking-widest uppercase overflow-hidden transition-all duration-300 hover:border-brand-accent hover:text-brand-bg select-none"
          >
            {/* Slide-up background fill on hover */}
            <span className="absolute inset-0 w-full h-full bg-brand-accent origin-bottom transform scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100 -z-10" />
            <span className="relative z-10 block text-center font-bold">SEND A MESSAGE</span>
          </a>

          <div className="flex flex-col gap-1 font-mono text-xs tracking-wider">
            <span className="text-brand-text/30 uppercase text-[10px]">TWITTER / X</span>
            <a
              href="https://x.com/fakemehta"
              target="_blank"
              referrerPolicy="no-referrer"
              className="text-brand-text hover:text-brand-accent transition-colors duration-200 flex items-center gap-1.5"
            >
              @fakemehta
              <span className="text-[10px] opacity-60">↗</span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer Branding and Clean Credits */}
      <footer className="max-w-5xl mx-auto w-full border-t border-brand-grid/40 pt-12 mt-16 flex flex-col sm:flex-row justify-between items-center gap-6 font-mono text-[10px] tracking-widest text-brand-text/40 uppercase">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>SYSTEMS OPERATIONAL</span>
        </div>
        <div className="flex flex-wrap gap-6 justify-center sm:justify-end">
          <span>© 2026 ARYAN MEHTA STUDIO</span>
          <span className="text-brand-text/20">|</span>
          <span>EST. 2016</span>
        </div>
      </footer>
    </section>
  );
}
