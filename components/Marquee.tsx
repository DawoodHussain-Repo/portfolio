"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Marquee() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".marquee-track", {
        xPercent: -50,
        repeat: -1,
        duration: 25,
        ease: "none",
      });
    }, marqueeRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={marqueeRef}
      className="w-full overflow-hidden bg-surface-muted border-y-2 border-border-primary py-6 sm:py-8 relative select-none font-sans"
    >
      <div className="marquee-track flex whitespace-nowrap gap-12 font-display font-extrabold text-2xl sm:text-4xl uppercase text-accent-primary tracking-tight">
        <span>FULLSTACK ARCHITECTURE • APPLIED AI & LLM PIPELINES • RAG & VECTOR SEARCH • FASTAPI & NEXT.JS • </span>
        <span>FULLSTACK ARCHITECTURE • APPLIED AI & LLM PIPELINES • RAG & VECTOR SEARCH • FASTAPI & NEXT.JS • </span>
      </div>
    </div>
  );
}
