"use client";

import { useEffect, useRef } from "react";
import { Github, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    number: "01",
    title: "5+ Major Projects",
    subtitle: "Full-Stack Development",
    description:
      "Engineered diverse applications from fintech forecasting to encrypted messaging platforms.",
    theme: "dark",
    graphic: "lines",
  },
  {
    number: "02",
    title: "AI/ML Integration",
    subtitle: "Machine Learning & NLP",
    description:
      "Built AI-powered platforms using TensorFlow, LangChain, and advanced neural networks.",
    theme: "light",
    graphic: "dots",
  },
  {
    number: "03",
    title: "16+ Technologies",
    subtitle: "Modern Tech Stack",
    description:
      "Proficient in React, Next.js, Node.js, Python, Docker, and cloud deployment.",
    theme: "dark",
    graphic: "radial",
  },
  {
    number: "04",
    title: "Production-Ready Applications",
    subtitle: "Scalable & Secure Systems",
    description:
      "Developed enterprise-grade applications with authentication, real-time features, payment processing, and containerized deployment. Implemented best practices for security, performance optimization, and monitoring.",
    theme: "light-wide",
    graphic: "geometric",
  },
];

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".highlight-card", {
        scrollTrigger: {
          trigger: ".highlights-container",
          start: "top 80%",
        },
        opacity: 0,
        y: 50,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderGraphic = (type: string) => {
    switch (type) {
      case "lines":
        return (
          <svg className="w-36 h-36 sm:w-48 sm:h-48 opacity-40" viewBox="0 0 200 200" fill="none">
            {Array.from({ length: 20 }).map((_, i) => (
              <line
                key={i}
                x1="0"
                y1={10 + i * 10}
                x2="200"
                y2={10 + i * 10}
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.3"
              />
            ))}
            <line
              x1="20"
              y1="0"
              x2="180"
              y2="200"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        );
      case "dots":
        return (
          <svg className="w-36 h-36 sm:w-48 sm:h-48 opacity-40" viewBox="0 0 200 200" fill="none">
            {Array.from({ length: 15 }).map((_, i) =>
              Array.from({ length: 15 }).map((_, j) => (
                <circle
                  key={`${i}-${j}`}
                  cx={10 + j * 13}
                  cy={10 + i * 13}
                  r="1.5"
                  fill="currentColor"
                  opacity="0.2"
                />
              ))
            )}
            <circle
              cx="150"
              cy="150"
              r="40"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.4"
            />
          </svg>
        );
      case "radial":
        return (
          <svg className="w-36 h-36 sm:w-48 sm:h-48 opacity-40" viewBox="0 0 200 200" fill="none">
            {Array.from({ length: 60 }).map((_, i) => {
              const angle = (i * 6 * Math.PI) / 180;
              const x1 = 100;
              const y1 = 100;
              const x2 = Math.round(100 + Math.cos(angle) * (40 + (i % 3) * 10) * 100) / 100;
              const y2 = Math.round(100 + Math.sin(angle) * (40 + (i % 3) * 10) * 100) / 100;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="currentColor"
                  strokeWidth="0.5"
                  opacity="0.3"
                />
              );
            })}
          </svg>
        );
      case "geometric":
        return (
          <svg
            className="w-48 h-36 sm:w-72 sm:h-48 opacity-40"
            viewBox="0 0 300 200"
            fill="none"
          >
            <path
              d="M250 150 L280 100 L250 50 L220 100 Z"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.3"
            />
            <path
              d="M260 120 L280 100 L260 80"
              stroke="currentColor"
              strokeWidth="1.5"
              opacity="0.5"
            />
            <line
              x1="220"
              y1="100"
              x2="280"
              y2="100"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.3"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-surface-base font-sans" id="work" ref={sectionRef}>
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionHeader
          title="Featured Highlights"
          subtitle="Key achievements and technical capabilities"
        />

        <div className="highlights-container mt-12 md:mt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {highlights.slice(0, 3).map((highlight) => (
              <Card
                key={highlight.number}
                variant={highlight.theme === "dark" ? "dark" : "light"}
                className="highlight-card p-8 sm:p-10 min-h-[300px] flex flex-col justify-between overflow-hidden relative group hover:-translate-y-1 transition-transform duration-300"
              >
                <CardContent className="p-0 z-interactive relative">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 leading-snug">
                    {highlight.title}
                  </h3>
                  <p className="text-xs font-semibold tracking-wider uppercase opacity-70 mb-4">
                    {highlight.subtitle}
                  </p>
                  <p className="text-sm leading-relaxed opacity-85">
                    {highlight.description}
                  </p>
                </CardContent>
                <div className="text-xs font-mono font-semibold tracking-widest opacity-50 z-interactive relative mt-6">
                  {highlight.number}
                </div>
                <div className="absolute bottom-0 right-0 z-content pointer-events-none">
                  {renderGraphic(highlight.graphic)}
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 mb-12">
            {highlights.slice(3).map((highlight) => (
              <Card
                key={highlight.number}
                variant="light"
                className="highlight-card p-8 sm:p-10 min-h-[260px] flex flex-col justify-between overflow-hidden relative group hover:-translate-y-1 transition-transform duration-300"
              >
                <CardContent className="p-0 z-interactive relative max-w-2xl">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 leading-snug">
                    {highlight.title}
                  </h3>
                  <p className="text-xs font-semibold tracking-wider uppercase opacity-70 mb-4">
                    {highlight.subtitle}
                  </p>
                  <p className="text-sm leading-relaxed opacity-85">
                    {highlight.description}
                  </p>
                </CardContent>
                <div className="text-xs font-mono font-semibold tracking-widest opacity-50 z-interactive relative mt-6">
                  {highlight.number}
                </div>
                <div className="absolute bottom-0 right-0 z-content pointer-events-none">
                  {renderGraphic(highlight.graphic)}
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16 sm:mt-20 md:mt-24 pt-4">
            <a
              href="https://github.com/DawoodHussain-Repo?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="primary" size="lg" className="inline-flex items-center gap-3">
                <Github size={20} />
                <span>View All Projects on GitHub</span>
                <ArrowRight size={20} />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
