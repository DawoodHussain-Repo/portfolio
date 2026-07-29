export function Marquee() {
  return (
    <div className="w-full overflow-hidden bg-surface-inverse text-text-inverse py-4 font-mono text-xs tracking-widest uppercase border-y border-border-primary">
      <div className="flex whitespace-nowrap animate-marquee gap-8">
        <span>AVAILABLE FOR FREELANCE • </span>
        <span>HIRE THE SYSTEM • </span>
        <span>BUILDING THE FUTURE • </span>
        <span>MODERN TECH CLEAN CODE • </span>
        <span>AVAILABLE FOR FREELANCE • </span>
        <span>HIRE THE SYSTEM • </span>
        <span>BUILDING THE FUTURE • </span>
        <span>MODERN TECH CLEAN CODE • </span>
      </div>
    </div>
  );
}
