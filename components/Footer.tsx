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
} from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border-primary py-16 md:py-20 font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-10 md:gap-16 lg:gap-20">
        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-text-primary">
            Dawood Hussain
          </h3>
          <p className="text-sm md:text-base text-text-muted leading-relaxed max-w-md">
            Software Engineering graduate from FAST NUCES building applied AI systems
            from prototype to production. Specializing in Fullstack Engineering,
            RAG pipelines, and Agentic AI.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold tracking-widest uppercase mb-6 text-text-muted">
            Quick Links
          </h4>
          <div className="flex flex-col gap-4">
            <a
              href="#skills"
              className="text-sm text-text-primary hover:opacity-50 transition-opacity inline-flex items-center gap-2.5"
            >
              <Code2 size={16} />
              <span>Skills</span>
            </a>
            <a
              href="#work"
              className="text-sm text-text-primary hover:opacity-50 transition-opacity inline-flex items-center gap-2.5"
            >
              <Briefcase size={16} />
              <span>Projects</span>
            </a>
            <a
              href="https://github.com/DawoodHussain-Repo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-text-primary hover:opacity-50 transition-opacity inline-flex items-center gap-2.5"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <a
              href="/Dawood-Hussain.pdf"
              download="Dawood-Hussain-Resume.pdf"
              className="text-sm text-text-primary hover:opacity-50 transition-opacity inline-flex items-center gap-2.5"
            >
              <FileText size={16} />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold tracking-widest uppercase mb-6 text-text-muted">
            Contact
          </h4>
          <div className="flex flex-col gap-4">
            <a
              href="mailto:dawood90999@gmail.com"
              className="text-sm text-text-primary hover:opacity-50 transition-opacity inline-flex items-center gap-2.5"
            >
              <Mail size={16} />
              <span>Email</span>
            </a>
            <a
              href="tel:+923054449099"
              className="text-sm text-text-primary hover:opacity-50 transition-opacity inline-flex items-center gap-2.5"
            >
              <Phone size={16} />
              <span>Phone</span>
            </a>
            <a
              href="https://linkedin.com/in/dawood-hussain-6a800622a"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-text-primary hover:opacity-50 transition-opacity inline-flex items-center gap-2.5"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://x.com/DHussain16725"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-text-primary hover:opacity-50 transition-opacity inline-flex items-center gap-2.5"
            >
              <Twitter size={16} />
              <span>X (Twitter)</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 md:mt-20 pt-6 md:pt-8 border-t border-border-primary flex flex-col md:flex-row justify-between items-center gap-5 text-center md:text-left">
        <div className="text-sm text-text-muted inline-flex items-center">
          <MapPin size={14} className="mr-1.5 flex-shrink-0" />
          © 2026 Dawood Hussain. Lahore, Pakistan.
        </div>
        <div className="flex gap-6">
          <a
            href="https://github.com/DawoodHussain-Repo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-text-primary hover:opacity-50 hover:-translate-y-0.5 transition-all"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/in/dawood-hussain-6a800622a"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-text-primary hover:opacity-50 hover:-translate-y-0.5 transition-all"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://x.com/DHussain16725"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            className="text-text-primary hover:opacity-50 hover:-translate-y-0.5 transition-all"
          >
            <Twitter size={20} />
          </a>
          <a
            href="mailto:dawood90999@gmail.com"
            aria-label="Email"
            className="text-text-primary hover:opacity-50 hover:-translate-y-0.5 transition-all"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
