"use client";

import { useState, useEffect } from "react";
import { Download, X, Menu, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    <>
      {/* Unique Floating Telemetry Island Navbar */}
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-[92%] max-w-[1250px] transition-all duration-300 font-sans rounded-2xl border-2 border-white bg-surface-base/90 backdrop-blur-xl px-6 sm:px-8 py-3.5 flex items-center justify-between ${
          scrolled
            ? "shadow-[0_8px_30px_rgba(0,0,0,0.9)] border-accent-primary"
            : "shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
        }`}
      >
        {/* Left: Brand Emblem */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-2.5 h-2.5 bg-accent-primary animate-ping rounded-full" />
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl font-display font-extrabold uppercase tracking-tight text-text-primary group-hover:text-accent-primary transition-colors leading-none">
              DAWOOD HUSSAIN
            </span>
            <span className="text-[10px] font-mono text-accent-primary uppercase tracking-widest font-bold mt-0.5">
              APPLIED AI & FULLSTACK
            </span>
          </div>
        </a>

        {/* Center: Sleek Navigation Items (Lime Text, Black Background on Hover, Increased Padding & Size) */}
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

      {/* Fullscreen Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[300] bg-surface-base flex flex-col justify-between p-6 sm:p-10 transition-all duration-300 ease-in-out md:hidden font-sans ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-8"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-6 border-b-2 border-border-primary">
          <div className="flex flex-col">
            <span className="text-2xl font-display font-extrabold uppercase tracking-tight text-text-primary leading-none">
              DAWOOD HUSSAIN
            </span>
            <span className="text-xs font-mono text-accent-primary">
              FAST NUCES 2026
            </span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-3 border-2 border-accent-primary bg-accent-primary text-black cursor-pointer rounded-xl font-bold"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        {/* Drawer Links */}
        <div className="flex flex-col gap-6 my-auto py-8">
          <a
            href="#"
            className="text-3xl font-display font-extrabold uppercase tracking-tight text-text-primary hover:text-accent-primary transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            01 // HOME
          </a>
          <a
            href="#skills"
            className="text-3xl font-display font-extrabold uppercase tracking-tight text-accent-primary hover:text-accent-primary transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            02 // TECHNICAL ARSENAL
          </a>
          <a
            href="#work"
            className="text-3xl font-display font-extrabold uppercase tracking-tight text-accent-primary hover:text-accent-primary transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            03 // FEATURED PROJECTS
          </a>
          <a
            href="https://github.com/DawoodHussain-Repo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl font-display font-extrabold uppercase tracking-tight text-accent-primary hover:text-accent-primary transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            04 // GITHUB REPOSITORIES
          </a>
        </div>

        {/* Drawer Footer */}
        <div className="flex flex-col gap-6 pt-6 border-t-2 border-border-primary">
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
            <span className="text-accent-primary">FAST NUCES GRADUATE</span>
          </div>
        </div>
      </div>
    </>
  );
}
