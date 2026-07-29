"use client";

import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  Code2,
  Briefcase,
  FileText,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Footer() {
  return (
    <footer className="border-t-2 border-border-primary py-16 md:py-24 font-sans bg-surface-base text-text-primary">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-12 lg:gap-16">
        
        {/* Left Column: Brand & Narrative */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="solid" size="sm" className="font-mono text-xs font-bold">
                FAST NUCES 2026
              </Badge>
              <span className="font-mono text-xs text-accent-primary font-bold">
                SYS_STATUS // ONLINE
              </span>
            </div>

            <h3 className="text-3xl md:text-5xl font-display font-extrabold uppercase tracking-tight mb-4 text-text-primary">
              DAWOOD <span className="text-accent-primary">HUSSAIN</span>
            </h3>

            <p className="text-sm md:text-base text-text-muted leading-relaxed max-w-md font-sans font-medium">
              Software Engineering graduate from FAST NUCES building applied AI systems
              from prototype to production. Specializing in Fullstack Engineering,
              RAG pipelines, and Agentic AI.
            </p>
          </div>

          <div className="mt-8 font-mono text-xs text-text-subtle">
            // FOUNDER OF LEADTRAIL & LEAD TECH ON GATER FYP
          </div>
        </div>

        {/* Center Column: Quick Navigation Links */}
        <div>
          <h4 className="text-xs font-mono font-bold tracking-widest uppercase mb-6 text-accent-primary">
            NAVIGATION
          </h4>
          <div className="flex flex-col gap-3 font-mono text-sm">
            <a
              href="#skills"
              className="text-text-primary hover:text-accent-primary transition-colors inline-flex items-center gap-2"
            >
              <Code2 size={16} className="text-accent-primary" />
              <span>01 // TECHNICAL ARSENAL</span>
            </a>
            <a
              href="#work"
              className="text-text-primary hover:text-accent-primary transition-colors inline-flex items-center gap-2"
            >
              <Briefcase size={16} className="text-accent-primary" />
              <span>02 // FEATURED PROJECTS</span>
            </a>
            <a
              href="https://github.com/DawoodHussain-Repo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-primary hover:text-accent-primary transition-colors inline-flex items-center gap-2"
            >
              <Github size={16} className="text-accent-primary" />
              <span>03 // GITHUB REPOS</span>
              <ArrowUpRight size={14} />
            </a>
            <a
              href="/Dawood-Hussain.pdf"
              download="Dawood-Hussain-Resume.pdf"
              className="text-text-primary hover:text-accent-primary transition-colors inline-flex items-center gap-2"
            >
              <FileText size={16} className="text-accent-primary" />
              <span>04 // DOWNLOAD CV</span>
            </a>
          </div>
        </div>

        {/* Right Column: Contact Details */}
        <div>
          <h4 className="text-xs font-mono font-bold tracking-widest uppercase mb-6 text-accent-primary">
            CONNECT
          </h4>
          <div className="flex flex-col gap-3 font-mono text-sm">
            <a
              href="mailto:dawood90999@gmail.com"
              className="text-text-primary hover:text-accent-primary transition-colors inline-flex items-center gap-2"
            >
              <Mail size={16} className="text-accent-primary" />
              <span>dawood90999@gmail.com</span>
            </a>
            <a
              href="tel:+923054449099"
              className="text-text-primary hover:text-accent-primary transition-colors inline-flex items-center gap-2"
            >
              <Phone size={16} className="text-accent-primary" />
              <span>+92 305 444 9099</span>
            </a>
            <a
              href="https://linkedin.com/in/dawood-hussain-6a800622a"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-primary hover:text-accent-primary transition-colors inline-flex items-center gap-2"
            >
              <Linkedin size={16} className="text-accent-primary" />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} />
            </a>
            <a
              href="https://x.com/DHussain16725"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-primary hover:text-accent-primary transition-colors inline-flex items-center gap-2"
            >
              <Twitter size={16} className="text-accent-primary" />
              <span>X (Twitter)</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Barcode & Copyright Section */}
      <div className="mt-16 pt-8 border-t border-border-primary flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        <div className="text-xs font-mono text-text-muted flex items-center gap-2">
          <MapPin size={14} className="text-accent-primary flex-shrink-0" />
          <span>© 2026 DAWOOD HUSSAIN • LAHORE, PAKISTAN • FAST NUCES</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/DawoodHussain-Repo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 border border-border-primary bg-surface-muted flex items-center justify-center text-text-primary hover:border-accent-primary hover:text-accent-primary transition-colors rounded-lg"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com/in/dawood-hussain-6a800622a"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 border border-border-primary bg-surface-muted flex items-center justify-center text-text-primary hover:border-accent-primary hover:text-accent-primary transition-colors rounded-lg"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://x.com/DHussain16725"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            className="w-10 h-10 border border-border-primary bg-surface-muted flex items-center justify-center text-text-primary hover:border-accent-primary hover:text-accent-primary transition-colors rounded-lg"
          >
            <Twitter size={18} />
          </a>
          <a
            href="mailto:dawood90999@gmail.com"
            aria-label="Email"
            className="w-10 h-10 border border-border-primary bg-surface-muted flex items-center justify-center text-text-primary hover:border-accent-primary hover:text-accent-primary transition-colors rounded-lg"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
