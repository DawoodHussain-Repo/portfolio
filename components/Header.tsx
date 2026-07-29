"use client";

import { useState, useEffect } from "react";
import { Download, X, Menu, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";

interface HeaderProps {
  onResumeClick: () => void;
}

export function Header({ onResumeClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Floating Telemetry Island Navbar */}
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-[94%] max-w-[1300px] transition-all duration-300 font-sans rounded-2xl border-2 border-white bg-surface-base/90 backdrop-blur-xl px-6 sm:px-8 py-3.5 flex items-center justify-between ${
          scrolled
            ? "shadow-[0_8px_30px_rgba(0,0,0,0.9)] border-accent-primary"
            : "shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
        }`}
      >
        {/* Left: Stacked Display Logo */}
        <a href="#" className="flex flex-col group">
          <span className="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tighter text-white leading-[0.82] group-hover:text-accent-primary transition-colors">
            DAWOOD
          </span>
          <span className="text-2xl sm:text-3xl font-sans font-bold italic tracking-tight text-accent-primary leading-[0.82]">
            HUSSAIN
          </span>
        </a>

        {/* Center: Sleek Navigation Items */}
        <nav className="hidden md:flex items-center gap-3">
          <a
            href="#skills"
            className="px-5 py-2.5 rounded-xl font-mono text-sm font-bold uppercase tracking-wider text-accent-primary bg-surface-muted border border-border-primary hover:bg-black hover:text-accent-primary hover:border-accent-primary hover:shadow-[0_4px_0_0_#E6FF00] transition-all duration-200"
          >
            01 // SKILLS
          </a>
          <a
            href="#work"
            className="px-5 py-2.5 rounded-xl font-mono text-sm font-bold uppercase tracking-wider text-accent-primary bg-surface-muted border border-border-primary hover:bg-black hover:text-accent-primary hover:border-accent-primary hover:shadow-[0_4px_0_0_#E6FF00] transition-all duration-200"
          >
            02 // PROJECTS
          </a>
          <a
            href="https://github.com/DawoodHussain-Repo"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl font-mono text-sm font-bold uppercase tracking-wider text-accent-primary bg-surface-muted border border-border-primary hover:bg-black hover:text-accent-primary hover:border-accent-primary hover:shadow-[0_4px_0_0_#E6FF00] transition-all duration-200 flex items-center gap-1.5"
          >
            <span>03 // GITHUB</span>
            <ArrowUpRight size={14} className="text-accent-primary" />
          </a>
        </nav>

        {/* Right: CTA Button */}
        <div className="hidden sm:flex items-center gap-3">
          <a href="/Dawood-Hussain.pdf" download="Dawood-Hussain-Resume.pdf">
            <Button variant="primary" size="default" className="font-mono text-xs font-bold">
              <Download size={15} />
              <span>DOWNLOAD CV</span>
            </Button>
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden flex items-center gap-2 p-2.5 border-2 border-white bg-surface-muted text-text-primary hover:border-accent-primary transition-colors cursor-pointer rounded-xl"
          aria-label="Open menu"
        >
          <span className="font-mono text-xs font-bold text-accent-primary">MENU</span>
          <Menu size={20} />
        </button>
      </header>

      {/* Mobile Navbar Modal Dialog (Brings Out Modal Instead of Expand Animation) */}
      <Dialog
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        className="inset-x-4 top-16 bottom-16 sm:inset-x-8 sm:top-20 sm:bottom-20 max-w-lg mx-auto bg-surface-base border-4 border-white p-6 sm:p-8 rounded-3xl shadow-[0_12px_60px_rgba(0,0,0,0.95)] flex flex-col justify-between z-[1000]"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-border-primary">
          <div className="flex flex-col">
            <span className="text-2xl font-display font-extrabold uppercase tracking-tighter text-white leading-none">
              DAWOOD
            </span>
            <span className="text-2xl font-sans font-bold italic tracking-tight text-accent-primary leading-none">
              HUSSAIN
            </span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2.5 border-2 border-accent-primary bg-accent-primary text-black cursor-pointer rounded-xl font-bold shadow-[0_4px_0_0_#FFFFFF]"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Navigation Links */}
        <div className="flex flex-col gap-4 my-auto py-6">
          <a
            href="#"
            className="text-2xl font-display font-extrabold uppercase tracking-tight text-text-primary hover:text-accent-primary transition-colors p-3 bg-surface-muted rounded-xl border border-border-primary flex items-center justify-between"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>01 // HOME</span>
            <ArrowUpRight size={20} className="text-accent-primary" />
          </a>
          <a
            href="#skills"
            className="text-2xl font-display font-extrabold uppercase tracking-tight text-accent-primary hover:text-accent-primary transition-colors p-3 bg-surface-muted rounded-xl border border-border-primary flex items-center justify-between"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>02 // SKILLS</span>
            <ArrowUpRight size={20} className="text-accent-primary" />
          </a>
          <a
            href="#work"
            className="text-2xl font-display font-extrabold uppercase tracking-tight text-accent-primary hover:text-accent-primary transition-colors p-3 bg-surface-muted rounded-xl border border-border-primary flex items-center justify-between"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>03 // PROJECTS</span>
            <ArrowUpRight size={20} className="text-accent-primary" />
          </a>
          <a
            href="https://github.com/DawoodHussain-Repo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl font-display font-extrabold uppercase tracking-tight text-accent-primary hover:text-accent-primary transition-colors p-3 bg-surface-muted rounded-xl border border-border-primary flex items-center justify-between"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>04 // GITHUB</span>
            <ArrowUpRight size={20} className="text-accent-primary" />
          </a>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-col gap-4 pt-4 border-t-2 border-border-primary">
          <a
            href="/Dawood-Hussain.pdf"
            download="Dawood-Hussain-Resume.pdf"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Button variant="primary" size="lg" className="w-full justify-center">
              <Download size={18} />
              <span>DOWNLOAD CV</span>
            </Button>
          </a>

          <div className="flex items-center justify-between font-mono text-xs text-text-muted">
            <span>LAHORE, PAKISTAN</span>
            <span className="text-accent-primary font-bold">FAST NUCES 2026</span>
          </div>
        </div>
      </Dialog>
    </>
  );
}
