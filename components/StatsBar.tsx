"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

export function StatsBar() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stat-item",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: ".stats-section",
            start: "top 85%",
            toggleActions: "play none none none",
          },
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
      );

      // Animate numbers counting up
      const statValues = document.querySelectorAll(".stat-value");
      statValues.forEach((stat) => {
        const target = stat.textContent || "0";
        const isNumber = /^\d+/.test(target);

        if (isNumber) {
          const num = parseInt(target);
          const obj = { val: 0 };
          gsap.to(obj, {
            val: num,
            scrollTrigger: {
              trigger: ".stats-section",
              start: "top 85%",
              toggleActions: "play none none none",
            },
            duration: 1.5,
            ease: "power1.out",
            onUpdate: () => {
              const current = Math.ceil(obj.val);
              if (target.includes("+")) {
                (stat as HTMLElement).textContent = current + "+";
              } else {
                (stat as HTMLElement).textContent = current.toString();
              }
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="stats-section border-b border-border-primary py-0 font-sans" ref={sectionRef}>
      <div className="stats-grid grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border-primary">
        <Card variant="stat" className="stat-item py-8 md:py-12 px-6 lg:px-10">
          <div className="stat-value text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-2 text-text-primary">
            5+
          </div>
          <div className="stat-label text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-text-muted">
            Shipped AI & Fullstack Systems
          </div>
        </Card>
        <Card variant="stat" className="stat-item py-8 md:py-12 px-6 lg:px-10">
          <div className="stat-value text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-2 text-text-primary">
            20+
          </div>
          <div className="stat-label text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-text-muted">
            Technologies & Tools
          </div>
        </Card>
        <Card variant="stat" className="stat-item py-8 md:py-12 px-6 lg:px-10">
          <div className="stat-value text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-2 text-text-primary">
            2026
          </div>
          <div className="stat-label text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-text-muted">
            Software Engineering Graduate
          </div>
        </Card>
      </div>
    </section>
  );
}
