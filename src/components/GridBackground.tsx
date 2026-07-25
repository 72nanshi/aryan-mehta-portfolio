export default function GridBackground() {
  return (
    <div className="absolute inset-0 -z-20 pointer-events-none overflow-hidden">
      {/* Infinte repeating grid */}
      <div
        className="absolute inset-0 w-full h-full opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, #1a1a1a 1px, transparent 1px),
            linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
      
      {/* Vignette overlay for depth, soft center glow */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(8, 8, 8, 0) 0%, rgba(8, 8, 8, 0.85) 80%)"
        }}
      />

      {/* Structural layout lines for brutalist geometric architecture */}
      <div className="absolute left-6 md:left-24 top-0 bottom-0 w-[1px] bg-brand-grid/60" />
      <div className="absolute right-6 md:right-24 top-0 bottom-0 w-[1px] bg-brand-grid/60 hidden sm:block" />
    </div>
  );
}
