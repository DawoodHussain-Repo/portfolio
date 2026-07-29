"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, MapPin, Phone, ArrowRight, Github } from "lucide-react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-eyebrow",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.2,
          clearProps: "transform,opacity",
        },
      );

      gsap.fromTo(
        ".hero-title",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.4,
          clearProps: "transform,opacity",
        },
      );

      gsap.fromTo(
        ".hero-description",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.6,
          clearProps: "transform,opacity",
        },
      );

      gsap.fromTo(
        ".meta-item",
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.1,
          delay: 0.8,
          clearProps: "transform,opacity",
        },
      );

      gsap.fromTo(
        ".hero-actions .btn-primary, .hero-actions .btn-secondary",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.15,
          delay: 1,
          clearProps: "transform,opacity",
        },
      );

      if (profileRef.current) {
        gsap.fromTo(
          profileRef.current,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            delay: 0.5,
            ease: "back.out(1.7)",
            clearProps: "transform,opacity",
          },
        );
      }

      gsap.fromTo(
        ".hero-badge",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 1.2,
          clearProps: "transform,opacity",
        },
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero min-h-screen flex items-center justify-center pt-24 pb-16 font-sans" ref={heroRef}>
      <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 lg:gap-24 items-center">
        <div className="hero-left flex flex-col justify-center items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          <div className="hero-eyebrow text-xs sm:text-sm font-semibold tracking-widest uppercase mb-6 text-text-muted">
            Software Engineering Graduate • Applied AI & Fullstack
          </div>

          <h1 className="hero-title text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] font-bold leading-[0.95] mb-6 tracking-tight text-text-primary">
            Dawood
            <br />
            Hussain
          </h1>

          <p className="hero-description text-base sm:text-lg text-text-muted leading-relaxed mb-8 max-w-lg">
            Software Engineering graduate from FAST NUCES building applied AI systems
            from prototype to production. Founder of LeadTrail (AI RFQ triage SaaS);
            specializing in fullstack engineering, LLMs, RAG, and agentic AI.
          </p>

          <div className="hero-meta flex flex-col gap-4 py-6 my-2 border-y border-border-primary w-full max-w-md items-center lg:items-start">
            <div className="meta-item flex items-center gap-3 text-sm sm:text-base text-text-primary">
              <MapPin size={18} className="flex-shrink-0" />
              <span>Lahore, Pakistan</span>
            </div>
            <div className="meta-item flex items-center gap-3 text-sm sm:text-base text-text-primary">
              <Mail size={18} className="flex-shrink-0" />
              <a href="mailto:dawood90999@gmail.com" className="hover:opacity-50 transition-opacity">
                dawood90999@gmail.com
              </a>
            </div>
            <div className="meta-item flex items-center gap-3 text-sm sm:text-base text-text-primary">
              <Phone size={18} className="flex-shrink-0" />
              <a href="tel:+923054449099" className="hover:opacity-50 transition-opacity">
                +92 305 444 9099
              </a>
            </div>
          </div>

          <div className="hero-actions flex flex-col sm:flex-row gap-4 mt-6 w-full sm:w-auto">
            <a href="#work" className="btn-primary w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full sm:w-auto justify-center">
                <span>View Projects</span>
                <ArrowRight size={18} />
              </Button>
            </a>
            <a
              href="https://github.com/DawoodHussain-Repo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full sm:w-auto"
            >
              <Button variant="secondary" size="lg" className="w-full sm:w-auto justify-center">
                <Github size={18} />
                <span>GitHub</span>
              </Button>
            </a>
          </div>
        </div>

        <div className="hero-center flex flex-col items-center gap-8 order-1 lg:order-2">
          <div
            className="hero-profile w-44 h-44 sm:w-56 sm:h-56 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-border-primary bg-surface-muted flex items-center justify-center"
            ref={profileRef}
          >
            {!imageError ? (
              <img
                src="/profile.jpg"
                alt="Dawood Hussain"
                className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 hover:contrast-100 transition-all duration-300"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="text-4xl font-bold text-text-muted">DH</div>
            )}
          </div>

          <div className="hero-badge bg-surface-base border border-border-primary p-5 sm:p-6 flex flex-col gap-2 text-center w-full max-w-xs">
            <Badge variant="subtle" size="sm" className="mx-auto">
              Education
            </Badge>
            <div className="badge-value text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
              FAST NUCES
            </div>
            <div className="text-xs font-mono text-text-muted">
              B.S. Software Engineering • CGPA 3.19 • Graduated June 2026
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
