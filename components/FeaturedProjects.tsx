"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const featuredProjects = [
  {
    id: 1,
    title: "LeadTrail — AI RFQ Triage SaaS",
    subtitle: "Founder & Solo Engineer",
    date: "2026 – Present",
    description:
      "Founded and solo-built an AI-powered SaaS that triages incoming RFQs for industrial fastener distributors, architecting a two-stage AI pipeline for extraction, lead scoring, and draft generation.",
    highlights: [
      "Two-stage AI pipeline (Claude Haiku for extraction, LangChain for lead scoring & draft generation)",
      "Owned full product lifecycle: pricing strategy, tiered subscriptions, and outbound validation",
      "Deployed on Fly.io and Vercel, sourcing and qualifying real industrial prospects",
    ],
    stack: ["FastAPI", "TanStack Start", "Claude", "LangChain", "Fly.io", "Vercel"],
    github: "https://github.com/DawoodHussain-Repo",
  },
  {
    id: 2,
    title: "GATeR — Test Repair System",
    subtitle: "FYP Technical Lead",
    date: "2025 – 2026",
    description:
      "Led technical development of a 4-person FYP — built a RAG pipeline combining knowledge graph traversal and vector search to automatically repair broken Java test methods.",
    highlights: [
      "Achieved 98.59% compilation rate on repaired tests vs. 87.90% baseline across 1,207 test cases",
      "RAG pipeline combining Knowledge Graph (Kuzu) traversal and Vector Search (LanceDB)",
      "Ran ablation studies to validate design decisions and quantify component contributions",
    ],
    stack: ["Python", "Kuzu", "LanceDB", "LangChain", "RAG", "Java"],
    github: "https://github.com/DawoodHussain-Repo",
  },
  {
    id: 3,
    title: "DocIntel — AI Contract Analysis",
    subtitle: "Contract Risk & Protection Engine",
    date: "2026",
    description:
      "Built an end-to-end AI platform ingesting PDF contracts and returning structured risk analysis — detecting dangerous clauses, missing protections, and vague exploitable language.",
    highlights: [
      "Benchmarked RAG pipeline vs. direct LLM prompting; shipped leaner, high-performing architecture",
      "Structured JSON output detection with IP-based rate limiting on Vercel",
      "Detects dangerous clauses, missing protections, and exploitable language",
    ],
    stack: ["Next.js", "LangChain.js", "Groq", "Vercel", "Tailwind CSS"],
    github: "https://github.com/DawoodHussain-Repo",
  },
  {
    id: 4,
    title: "Image Translation Pipeline",
    subtitle: "OCR & Layout Recomposition System",
    date: "2026",
    description:
      "Built an 8-node FastAPI pipeline that OCRs text from images, detects source language with English early-return, translates via Gemini API, and recomposites translated text back into layout with Pillow.",
    highlights: [
      "8-node pipeline with Tesseract OCR, Gemini API translation, and Pillow layout recomposition",
      "Self-correcting verification step that re-checks composited output before returning",
      "Fail-open detection strategy avoiding hard failures on edge cases",
    ],
    stack: ["FastAPI", "Tesseract OCR", "Gemini API", "Pillow", "Python"],
    github: "https://github.com/DawoodHussain-Repo",
  },
  {
    id: 5,
    title: "Converso — AI Voice SaaS",
    subtitle: "Real-Time AI Companion Platform",
    date: "2025",
    description:
      "Architected and built a full-stack AI voice SaaS with tiered subscription gating and real-time voice conversations via Vapi AI, Clerk auth, and Sentry observability.",
    highlights: [
      "Real-time AI voice conversations via Vapi AI integration",
      "Scalable Supabase backend with Clerk authentication & Sentry monitoring",
      "Tiered subscription gating and full solo deployment pipeline",
    ],
    stack: [
      "Next.js",
      "React 19",
      "Tailwind CSS",
      "Supabase",
      "Vapi AI",
      "Clerk",
      "Sentry",
    ],
    github: "https://github.com/DawoodHussain-Repo",
  },
];

export function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".featured-card-wrapper",
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".featured-card-grid",
            start: "top 80%",
            toggleActions: "play none none none",
          },
          clearProps: "transform,opacity",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 md:py-36 bg-surface-base font-sans" id="work" ref={sectionRef}>
      <SectionHeader
        title="Featured Systems & Products"
        subtitle="Applied AI platforms, SaaS products, RAG systems, and production pipelines engineered from prototype to deployment"
      />

      <div className="featured-card-grid grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1400px] mx-auto">
        {featuredProjects.map((project, index) => (
          <div key={project.id} className="featured-card-wrapper">
            <Card
              variant="interactive"
              className={`p-8 sm:p-12 lg:p-14 flex flex-col justify-between h-full border-2 transition-all duration-300 ${
                activeProject === index
                  ? "bg-surface-muted border-accent-primary shadow-[0_0_30px_rgba(230,255,0,0.15)]"
                  : "bg-surface-base border-border-primary"
              }`}
              onMouseEnter={() => setActiveProject(index)}
              onMouseLeave={() => setActiveProject(null)}
            >
              <CardContent className="p-0 flex flex-col h-full">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-mono font-bold tracking-widest text-accent-primary">
                    // 0{index + 1}
                  </span>
                  <Badge variant="subtle" size="sm" className="font-mono text-[10px]">
                    {project.date}
                  </Badge>
                </div>

                <div className="mb-4">
                  <h3 className="text-2xl sm:text-4xl font-display font-extrabold uppercase tracking-tight text-text-primary mb-2">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="text-xs font-mono font-semibold uppercase tracking-wider text-text-muted">
                      {project.subtitle}
                    </p>
                  )}
                </div>

                <p className="text-sm sm:text-base text-text-muted leading-relaxed mb-6 font-sans">
                  {project.description}
                </p>

                <div className="flex flex-col gap-2.5 mb-8">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-muted">
                      <span className="text-accent-primary font-bold">→</span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6 border-t border-border-subtle">
                  <p className="text-xs font-mono font-semibold tracking-widest uppercase text-text-subtle mb-3">
                    TECH STACK
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.stack.map((tech, idx) => (
                      <Badge key={idx} variant="tech">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    <Button variant="primary" size="default" className="w-full justify-center">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="flex-shrink-0"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      <span>VIEW CODE & REPOSITORIES</span>
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      <div className="text-center mt-16 sm:mt-20 md:mt-24 pt-4">
        <a
          href="https://github.com/DawoodHussain-Repo?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="secondary" size="lg" className="inline-flex items-center gap-3">
            <span>VIEW ALL PROJECTS ON GITHUB</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Button>
        </a>
      </div>
    </section>
  );
}
