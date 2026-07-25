import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Opinion {
  num: string;
  text: string;
  context: string;
}

const OPINIONS: Opinion[] = [
  {
    num: "01",
    text: "AI won't replace founders. It'll expose bad ones.",
    context: "On agency, speed, and execution focus.",
  },
  {
    num: "02",
    text: "The best products I've built started as tools I needed myself.",
    context: "On authentic validation and scratch-your-own-itch builders.",
  },
  {
    num: "03",
    text: "Speed is a strategy. Most teams just don't commit to it.",
    context: "On operational urgency and shipping daily.",
  },
];

export default function Thinking() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const title = sectionRef.current?.querySelector(".thinking-title");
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

      const blocks = sectionRef.current?.querySelectorAll(".thinking-block");
      if (blocks && blocks.length > 0) {
        blocks.forEach((block) => {
          const number = block.querySelector(".thinking-num");
          const quote = block.querySelector(".thinking-quote");
          const footer = block.querySelector(".thinking-footer");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: block,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          });

          if (number) {
            tl.fromTo(
              number,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
            );
          }

          if (quote) {
            tl.fromTo(
              quote,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
              "-=0.4"
            );
          }

          if (footer) {
            tl.fromTo(
              footer,
              { opacity: 0 },
              { opacity: 1, duration: 0.5 },
              "-=0.3"
            );
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="thinking"
      ref={sectionRef}
      className="relative w-full py-24 px-6 md:px-24 border-b border-brand-grid overflow-hidden bg-[#0a0a0a]/30"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="thinking-title mb-20 font-mono text-[11px] tracking-widest text-brand-text/50 flex items-center gap-4">
          <span>03 / THINKING</span>
          <div className="h-[1px] flex-grow bg-brand-grid" />
          <span>SHARP ESSAYS / OPINIONS</span>
        </div>

        {/* Pull Quotes List */}
        <div className="flex flex-col gap-24">
          {OPINIONS.map((opinion) => (
            <div
              key={opinion.num}
              className="thinking-block flex flex-col md:flex-row gap-6 md:gap-16 items-start"
            >
              {/* Index Number */}
              <div className="thinking-num font-mono text-xs text-brand-accent tracking-widest pt-2 md:w-20">
                [{opinion.num}]
              </div>

              {/* Quote & Subtext */}
              <div className="flex-grow flex flex-col gap-6">
                <blockquote className="thinking-quote font-display font-medium text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-brand-text leading-tight tracking-tight max-w-4xl">
                  “{opinion.text}”
                </blockquote>

                <div className="thinking-footer font-mono text-[10px] tracking-widest text-brand-text/30 uppercase mt-2">
                  CONTEXT: {opinion.context}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
