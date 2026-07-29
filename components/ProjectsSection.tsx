"use client";

import { useEffect, useRef } from "react";
import { Github, ArrowRight, ExternalLink } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger);

const helmetProjects = [
  {
    id: "leadtrail",
    number: "01",
    tag: "SAAS FOUNDER",
    title: "LeadTrail AI RFQ Triage",
    subtitle: "Two-stage Claude & LangChain extraction pipeline for industrial fastener distributors",
    year: "2026",
    image: "/projects/leadtrail.png",
    tech: ["FastAPI", "TanStack Start", "Claude", "LangChain", "Fly.io", "Vercel"],
    github: "https://github.com/DawoodHussain-Repo",
    highlights: [
      "Two-stage AI extraction & lead scoring pipeline",
      "Owned full product lifecycle & outbound validation",
      "Live deployment on Fly.io & Vercel serving distributors",
    ],
  },
  {
    id: "gater",
    number: "02",
    tag: "FYP TECH LEAD",
    title: "GATeR Test Repair System",
    subtitle: "Knowledge Graph (Kuzu) & Vector Search (LanceDB) test repair pipeline",
    year: "2026",
    image: "/projects/gater.png",
    tech: ["Python", "Kuzu", "LanceDB", "LangChain", "RAG", "Java"],
    github: "https://github.com/DawoodHussain-Repo",
    highlights: [
      "Achieved 98.59% compilation rate across 1,207 test cases",
      "Knowledge Graph + Vector Search hybrid RAG",
      "Comprehensive ablation studies quantifying components",
    ],
  },
  {
    id: "docintel",
    number: "03",
    tag: "AI PLATFORM",
    title: "DocIntel Contract Analysis",
    subtitle: "RAG vs prompting benchmarked PDF contract risk engine",
    year: "2026",
    image: "/projects/docintel.png",
    tech: ["Next.js", "LangChain.js", "Groq", "Vercel", "Tailwind CSS"],
    github: "https://github.com/DawoodHussain-Repo",
    highlights: [
      "Detects dangerous clauses & exploitable language",
      "Benchmarked RAG vs direct LLM prompting for low latency",
      "IP-based rate limiting on Vercel deployment",
    ],
  },
  {
    id: "image-pipeline",
    number: "04",
    tag: "COMPUTER VISION",
    title: "Image Translation Pipeline",
    subtitle: "8-Node OCR & Pillow layout recomposition system",
    year: "2026",
    image: "/projects/image_translation.png",
    tech: ["FastAPI", "Tesseract OCR", "Gemini API", "Pillow", "Python"],
    github: "https://github.com/DawoodHussain-Repo",
    highlights: [
      "8-node OCR & Gemini translation pipeline",
      "Self-correcting verification recomposition step",
      "Fail-open detection strategy avoiding edge-case crashes",
    ],
  },
  {
    id: "converso",
    number: "05",
    tag: "VOICE AI SAAS",
    title: "Converso AI Voice Companion",
    subtitle: "Real-Time AI voice platform with Vapi AI & Supabase",
    year: "2025",
    image: "/projects/converso.png",
    tech: ["Next.js", "React 19", "Vapi AI", "Supabase", "Clerk", "Sentry"],
    github: "https://github.com/DawoodHussain-Repo",
    highlights: [
      "Real-time AI voice conversations via Vapi AI",
      "Supabase backend with Clerk authentication",
      "Sentry monitoring & error tracing pipeline",
    ],
  },
];

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".horizontal-project-card",
        { opacity: 0, y: 50, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".projects-horizontal-list",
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
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionHeader
          title="Featured Engineering Systems"
          subtitle="Horizontal split layouting — AI project image on the left, system details & repository action on the right"
        />

        {/* Horizontal Project Card List (Image Left, Text Right) */}
        <div className="projects-horizontal-list flex flex-col gap-10 sm:gap-12 my-12">
          {helmetProjects.map((project) => (
            <div
              key={project.id}
              className="horizontal-project-card relative flex flex-col lg:flex-row items-stretch gap-8 bg-[#161616] border-2 border-accent-primary rounded-3xl p-6 sm:p-8 md:p-10 transition-all duration-300 shadow-[0_4px_0_0_#FFFFFF] hover:shadow-[0_8px_0_0_#E6FF00] hover:-translate-y-2 group"
            >
              {/* Left Side: AI Project Preview Image (No Green Hover Border) */}
              <div className="w-full lg:w-5/12 flex-shrink-0 h-64 lg:h-auto min-h-[240px] rounded-2xl overflow-hidden border-2 border-border-primary relative bg-black">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-black/80 px-2.5 py-1 text-[10px] font-mono text-accent-primary border border-accent-primary rounded">
                  SYSTEM // {project.year}
                </div>
              </div>

              {/* Right Side: Project Title, Details, Tech Stack & Action Button */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  {/* Top Metadata */}
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-mono text-xs font-bold tracking-widest text-accent-primary">
                      //{project.number} {project.tag}
                    </span>
                    <Badge variant="solid" size="sm" className="font-mono text-[10px] bg-black text-accent-primary border-accent-primary">
                      SEASON {project.year}
                    </Badge>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold uppercase tracking-tight text-white mb-2">
                    {project.title}
                  </h3>

                  {/* Subtitle Description */}
                  <p className="text-sm sm:text-base text-text-muted font-sans font-medium leading-relaxed mb-4">
                    {project.subtitle}
                  </p>

                  {/* Key Highlights */}
                  <div className="flex flex-col gap-1.5 mb-6">
                    {project.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-bold text-text-muted">
                        <span className="text-accent-primary">→</span>
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, idx) => (
                      <Badge
                        key={idx}
                        variant="tech"
                        className="bg-surface-subtle text-white border-border-primary font-mono text-[10px] font-bold"
                      >
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Bottom Shelf Action */}
                <div className="pt-4 border-t border-border-primary flex items-center justify-between">
                  <div className="font-mono text-xs font-extrabold text-white">
                    {project.title.split(" ")[0]} <span className="text-accent-primary">{project.year}</span>
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0"
                  >
                    <Button
                      variant="primary"
                      size="sm"
                      className="font-mono text-xs font-bold rounded-xl shadow-[0_4px_0_0_#FFFFFF]"
                    >
                      <span>VIEW REPO</span>
                      <ExternalLink size={14} />
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom GitHub Repository Action */}
        <div className="text-center mt-16 pt-4">
          <a
            href="https://github.com/DawoodHussain-Repo?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="secondary" size="lg" className="inline-flex items-center gap-3">
              <span>VIEW ALL REPOSITORIES ON GITHUB</span>
              <ArrowRight size={20} />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
