"use client";

import { useEffect, useRef } from "react";
import { Github, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger);

const engineeringProjects = [
  {
    id: "leadtrail",
    number: "01",
    title: "LeadTrail — AI RFQ Triage SaaS",
    subtitle: "Founder & Solo Engineer • 2026 – Present",
    isLimeHighlight: true,
    description:
      "Founded and solo-built an AI-powered SaaS that triages incoming RFQs for industrial fastener distributors, architecting a two-stage AI pipeline (Claude Haiku for extraction, LangChain for lead scoring and draft generation). Deployed on Fly.io and Vercel.",
    highlights: [
      "Two-stage AI extraction & lead scoring pipeline",
      "Owned full product lifecycle: pricing strategy & outbound validation",
      "Deployed on Fly.io & Vercel serving industrial distributors",
    ],
    tech: ["FastAPI", "TanStack Start", "Claude", "LangChain", "Fly.io", "Vercel"],
    github: "https://github.com/DawoodHussain-Repo",
  },
  {
    id: "gater",
    number: "02",
    title: "GATeR — Test Repair System",
    subtitle: "FYP Technical Lead • 2025 – 2026",
    isLimeHighlight: false,
    description:
      "Led technical development of a 4-person FYP — built a RAG pipeline combining Knowledge Graph (Kuzu) traversal and Vector Search (LanceDB) to automatically repair broken Java test methods. Achieved 98.59% compilation rate across 1,207 test cases.",
    highlights: [
      "Achieved 98.59% compilation rate vs. 87.90% baseline",
      "Knowledge Graph (Kuzu) + Vector Search (LanceDB) RAG pipeline",
      "Quantified component contributions through ablation studies",
    ],
    tech: ["Python", "Kuzu", "LanceDB", "LangChain", "RAG", "Java"],
    github: "https://github.com/DawoodHussain-Repo",
  },
  {
    id: "docintel",
    number: "03",
    title: "DocIntel — AI Contract Analysis",
    subtitle: "End-to-End Contract Intelligence Engine • 2026",
    isLimeHighlight: false,
    description:
      "Built an end-to-end AI platform ingesting PDF contracts and returning structured risk analysis — detecting dangerous clauses, missing protections, and vague exploitable language with IP-based rate limiting on Vercel.",
    highlights: [
      "Benchmarked RAG vs. direct LLM prompting for optimal latency",
      "Detects dangerous clauses, missing protections & vague language",
      "Structured JSON output pipeline with Vercel rate limiting",
    ],
    tech: ["Next.js", "LangChain.js", "Groq", "Vercel", "Tailwind CSS"],
    github: "https://github.com/DawoodHussain-Repo",
  },
  {
    id: "image-pipeline",
    number: "04",
    title: "Image Translation Pipeline",
    subtitle: "8-Node OCR & Layout Recomposition • 2026",
    isLimeHighlight: true,
    description:
      "Built an 8-node FastAPI pipeline that OCRs text from images, detects source language with an English early-return, translates through the Gemini API, and recomposites translated text back into the original layout with Pillow.",
    highlights: [
      "8-node OCR, Gemini translation & Pillow layout recomposition",
      "Self-correcting verification step re-checking composited output",
      "Fail-open detection strategy avoiding edge-case failures",
    ],
    tech: ["FastAPI", "Tesseract OCR", "Gemini API", "Pillow", "Python"],
    github: "https://github.com/DawoodHussain-Repo",
  },
  {
    id: "converso",
    number: "05",
    title: "Converso — AI Voice SaaS",
    subtitle: "Real-Time AI Companion Platform • 2025",
    isLimeHighlight: false,
    description:
      "Architected and built a full-stack AI voice SaaS with tiered subscription gating and real-time voice conversations via Vapi AI, Clerk auth, Supabase backend, and Sentry observability.",
    highlights: [
      "Real-time AI voice conversations via Vapi AI integration",
      "Scalable Supabase backend with Clerk authentication",
      "Full solo deployment pipeline & Sentry error tracking",
    ],
    tech: ["Next.js", "React 19", "Supabase", "Vapi AI", "Clerk", "Sentry"],
    github: "https://github.com/DawoodHussain-Repo",
  },
];

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".engineering-project-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".projects-container",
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
    <section className="py-20 md:py-28 bg-surface-base font-sans" id="work" ref={sectionRef}>
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionHeader
          title="Engineering Highlights & Systems"
          subtitle="Applied AI platforms, SaaS products, RAG systems, and production pipelines engineered from prototype to deployment"
        />

        <div className="projects-container flex flex-col gap-8 my-12">
          {engineeringProjects.map((project) => (
            <div key={project.id} className="engineering-project-card">
              <Card
                variant="interactive"
                className={`p-8 sm:p-10 border-2 rounded-xl transition-all duration-200 ${
                  project.isLimeHighlight
                    ? "bg-accent-primary text-black border-white shadow-[0_4px_0_0_#FFFFFF] hover:-translate-y-1 hover:shadow-[0_8px_0_0_#FFFFFF]"
                    : "bg-surface-muted text-white border-white shadow-[0_4px_0_0_#FFFFFF] hover:border-accent-primary hover:shadow-[0_8px_0_0_#E6FF00] hover:-translate-y-1"
                }`}
              >
                <CardContent className="p-0 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className={`font-mono text-sm font-bold ${
                          project.isLimeHighlight ? "text-black" : "text-accent-primary"
                        }`}
                      >
                        //{project.number}
                      </span>
                      <Badge
                        variant="solid"
                        size="sm"
                        className={`font-mono text-xs font-bold ${
                          project.isLimeHighlight
                            ? "bg-black text-accent-primary border-black"
                            : "bg-surface-subtle text-white border-border-primary"
                        }`}
                      >
                        {project.subtitle}
                      </Badge>
                    </div>

                    <h3
                      className={`text-2xl sm:text-4xl font-display font-extrabold uppercase tracking-tight mb-3 ${
                        project.isLimeHighlight ? "text-black" : "text-white"
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p
                      className={`text-sm sm:text-base leading-relaxed mb-6 font-sans ${
                        project.isLimeHighlight ? "text-black font-bold" : "text-text-muted"
                      }`}
                    >
                      {project.description}
                    </p>

                    <div className="flex flex-col gap-2 mb-6">
                      {project.highlights.map((highlight, idx) => (
                        <div
                          key={idx}
                          className={`flex items-start gap-2.5 text-xs sm:text-sm font-bold ${
                            project.isLimeHighlight ? "text-black" : "text-text-muted"
                          }`}
                        >
                          <span className={project.isLimeHighlight ? "text-black" : "text-accent-primary"}>
                            →
                          </span>
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t, idx) => (
                        <Badge
                          key={idx}
                          variant="tech"
                          className={
                            project.isLimeHighlight
                              ? "bg-black text-accent-primary border-black font-bold"
                              : "bg-surface-subtle text-white border-border-primary"
                          }
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="lg:self-center flex-shrink-0">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        variant={project.isLimeHighlight ? "secondary" : "primary"}
                        size="default"
                        className="inline-flex items-center gap-2"
                      >
                        <Github size={18} />
                        <span>View Repository</span>
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 pt-4">
          <a
            href="https://github.com/DawoodHussain-Repo?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="secondary" size="lg" className="inline-flex items-center gap-3">
              <span>View All Repositories on GitHub</span>
              <ArrowRight size={20} />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
