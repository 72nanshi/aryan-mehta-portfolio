import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import HeroScene from "./HeroScene";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation for the massive statement
      const words = titleRef.current?.querySelectorAll(".animate-word");
      if (words && words.length > 0) {
        gsap.fromTo(
          words,
          {
            y: 50,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.1,
            ease: "power4.out",
            delay: 0.2,
          }
        );
      }

      // Fade in the top header and footer indicators
      gsap.fromTo(
        ".hero-fade-in",
        { opacity: 0 },
        { opacity: 1, duration: 1.5, ease: "power2.out", delay: 0.8 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleExploreClick = () => {
    const el = document.getElementById("ventures");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col justify-between px-6 md:px-24 py-12 overflow-hidden border-b border-brand-grid"
    >
      {/* Interactive Three.js particle cloud canvas */}
      <HeroScene />

      {/* Hero Header branding */}
      <header className="hero-fade-in w-full flex items-center justify-between z-10 py-4 border-b border-brand-grid/60 bg-brand-bg/80 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <span className="text-brand-accent font-bold text-lg tracking-tighter">AM.</span>
          <div className="h-4 w-px bg-brand-grid"></div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-brand-text/50">Serial Founder</span>
        </div>
        <div className="text-right font-mono text-[10px] uppercase tracking-widest text-brand-text/50 hidden sm:block">
          Currently breaking things with AI
        </div>
      </header>

      {/* Main Tagline Typography */}
      <div className="my-auto max-w-5xl z-10">
        <h1
          ref={titleRef}
          className="font-display font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight text-brand-text flex flex-col gap-1 sm:gap-2"
        >
          <span className="block overflow-hidden pb-1 sm:pb-3">
            <span className="inline-block animate-word">4 products.</span>
          </span>
          <span className="block overflow-hidden pb-1 sm:pb-3">
            <span className="inline-block animate-word">2 exits.</span>
          </span>
          <span className="block overflow-hidden pb-1 sm:pb-3">
            <span className="inline-block animate-word">
              Currently breaking
            </span>
          </span>
          <span className="block overflow-hidden pb-1 sm:pb-3">
            <span className="inline-block animate-word text-brand-accent">
              things with AI.
            </span>
          </span>
        </h1>
      </div>

      {/* Hero Footer Indicator */}
      <div className="hero-fade-in w-full flex justify-between items-end z-10 font-mono text-[10px] tracking-widest text-brand-text/40">
        <div className="flex flex-col gap-1">
          <span>PORTFOLIO / MANIFESTO</span>
          <span>EST. 2020 — 2026</span>
        </div>

        <button
          onClick={handleExploreClick}
          className="group flex items-center gap-3 hover:text-brand-accent transition-colors duration-300 cursor-pointer focus:outline-none"
          aria-label="Scroll to Ventures"
        >
          <span className="relative">
            SCROLL TO EXPLORE
            <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-brand-accent transition-all duration-300 group-hover:w-full" />
          </span>
          <span className="inline-block animate-bounce font-sans text-xs">↓</span>
        </button>
      </div>
    </section>
  );
}
