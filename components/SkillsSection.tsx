"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger);

const bentoCategories = [
  {
    id: "ai-rag",
    span: "lg:col-span-7",
    title: "Applied AI, LLMs & RAG Pipelines",
    tag: "PRIMARY CORE FOCUS",
    description:
      "Architected production RAG systems, Knowledge Graph traversals, automated test repair, and real-time voice AI.",
    skills: [
      { name: "LangChain", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "LangGraph", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
      { name: "PyTorch", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
      { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    ],
  },
  {
    id: "fullstack",
    span: "lg:col-span-5",
    title: "Fullstack Systems & APIs",
    tag: "WEB ARCHITECTURE",
    description:
      "Building high-throughput React 19 / Next.js web applications, REST backends, and microservices.",
    skills: [
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "React 19", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    ],
  },
  {
    id: "databases",
    span: "lg:col-span-5",
    title: "Relational, Vector & Graph DBs",
    tag: "MULTI-MODAL DATA",
    description:
      "Engineered vector search (LanceDB) and Knowledge Graph traversals (Kuzu) alongside SQL/NoSQL stores.",
    skills: [
      { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "Supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" },
      { name: "LanceDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "Kuzu Graph", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    ],
  },
  {
    id: "devops",
    span: "lg:col-span-7",
    title: "Cloud Infrastructure & Deployment",
    tag: "CONTAINERS & CI/CD",
    description:
      "Production containerized deployments with automated CI/CD workflows, monitoring, and cloud hosting.",
    skills: [
      { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
      { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Kubernetes", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
      { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
      { name: "Git & Actions", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    ],
  },
];

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".bento-box",
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".bento-grid-container",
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
    <section
      className="skills-section py-20 md:py-28 border-y-2 border-border-primary bg-surface-base font-sans"
      id="skills"
      ref={sectionRef}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionHeader
          title="Technical Arsenal"
          subtitle="Fullstack engineering, applied LLM & RAG frameworks, vector databases, and cloud infrastructure"
        />

        {/* Asymmetric Bento Grid Layout */}
        <div className="bento-grid-container grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 my-12">
          {bentoCategories.map((bento) => (
            <div
              key={bento.id}
              className={`bento-box ${bento.span} bg-surface-muted border-2 border-white p-8 sm:p-10 rounded-2xl shadow-[0_4px_0_0_#FFFFFF] hover:border-accent-primary hover:shadow-[0_8px_0_0_#E6FF00] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <Badge variant="solid" size="sm" className="font-mono text-xs font-bold">
                    {bento.tag}
                  </Badge>
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-text-primary mb-3 group-hover:text-accent-primary transition-colors">
                  {bento.title}
                </h3>

                <p className="text-sm sm:text-base text-text-muted leading-relaxed mb-8 font-sans font-medium">
                  {bento.description}
                </p>
              </div>

              {/* Skill Pill Grid Inside Bento Box */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 border-t border-border-primary">
                {bento.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 bg-surface-base border border-border-primary rounded-xl hover:border-accent-primary hover:bg-surface-subtle transition-all duration-200 cursor-default"
                  >
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className="w-5 h-5 flex-shrink-0 object-contain"
                    />
                    <span className="text-xs font-bold tracking-tight text-text-primary truncate font-sans">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
