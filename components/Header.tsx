"use client";

import { useState, useEffect } from "react";
import { Download, X, Menu, Code2, Briefcase, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onResumeClick: () => void;
}

export function Header({ onResumeClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] bg-surface-base border-b border-border-primary font-sans">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-4 flex items-center justify-between">
        <div className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
          DH
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <a
            href="#skills"
            className="text-sm font-medium text-text-primary flex items-center gap-2 relative py-2 transition-opacity hover:opacity-70 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-border-primary after:transition-all hover:after:w-full"
          >
            <Code2 size={18} />
            <span>Skills</span>
          </a>
          <a
            href="#work"
            className="text-sm font-medium text-text-primary flex items-center gap-2 relative py-2 transition-opacity hover:opacity-70 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-border-primary after:transition-all hover:after:w-full"
          >
            <Briefcase size={18} />
            <span>Projects</span>
          </a>
          <a
            href="https://github.com/DawoodHussain-Repo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-text-primary flex items-center gap-2 relative py-2 transition-opacity hover:opacity-70 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-border-primary after:transition-all hover:after:w-full"
          >
            <Github size={18} />
            <span>GitHub</span>
          </a>
          <a
            href="/Dawood-Hussain.pdf"
            download="Dawood-Hussain-Resume.pdf"
          >
            <Button variant="primary" size="default">
              <Download size={16} />
              <span>Download CV</span>
            </Button>
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden z-[200] flex items-center justify-center p-2 border border-border-primary text-text-primary bg-transparent cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      <div
        className={`fixed inset-0 z-[99] bg-surface-base flex flex-col p-8 pt-24 gap-6 transition-transform duration-350 ease-smooth md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <a
          href="#skills"
          className="text-xl font-semibold text-text-primary py-4 border-b border-border-subtle flex items-center gap-3"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Code2 size={20} />
          <span>Skills</span>
        </a>
        <a
          href="#work"
          className="text-xl font-semibold text-text-primary py-4 border-b border-border-subtle flex items-center gap-3"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Briefcase size={20} />
          <span>Projects</span>
        </a>
        <a
          href="https://github.com/DawoodHussain-Repo"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xl font-semibold text-text-primary py-4 border-b border-border-subtle flex items-center gap-3"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Github size={20} />
          <span>GitHub</span>
        </a>
        <a
          href="/Dawood-Hussain.pdf"
          download="Dawood-Hussain-Resume.pdf"
          className="mt-6"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Button variant="primary" size="lg" className="w-full justify-center">
            <Download size={18} />
            <span>Download CV</span>
          </Button>
        </a>
      </div>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[98] bg-black/30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </header>
  );
}
