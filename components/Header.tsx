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

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-[94%] max-w-[1300px] transition-all duration-300 font-sans rounded-2xl border-2 border-white bg-surface-base/95 backdrop-blur-xl px-6 sm:px-8 py-3.5 flex flex-col justify-center overflow-hidden ${
        scrolled
          ? "shadow-[0_8px_30px_rgba(0,0,0,0.9)] border-accent-primary"
          : "shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
      }`}
    >
      {/* Top Navbar Bar */}
      <div className="flex items-center justify-between w-full">
        {/* Left: Stacked Logo (DAWOOD in Anybody Display + HUSSAIN in Bricolage Italic) */}
        <a href="#" className="flex flex-col group">
          <span className="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tighter text-white leading-[0.82] group-hover:text-accent-primary transition-colors">
            DAWOOD
          </span>
          <span className="text-2xl sm:text-3xl font-sans font-bold italic tracking-tight text-accent-primary leading-[0.82]">
            HUSSAIN
          </span>
        </a>

        {/* Center: Desktop Navigation Items */}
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

        {/* Right: Desktop CTA Button */}
        <div className="hidden sm:flex items-center gap-3">
          <a href="/Dawood-Hussain.pdf" download="Dawood-Hussain-Resume.pdf">
            <Button variant="primary" size="default" className="font-mono text-xs font-bold">
              <Download size={15} />
              <span>DOWNLOAD CV</span>
            </Button>
          </a>
        </div>

        {/* Mobile Toggle Button (Lime BG Variant with Black Text) */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex items-center gap-2 px-3.5 py-2 border-2 border-white bg-accent-primary text-black hover:bg-white transition-colors cursor-pointer rounded-xl font-bold shadow-[0_4px_0_0_#FFFFFF]"
          aria-label="Toggle mobile menu"
        >
          <span className="font-mono text-xs font-bold text-black">
            {mobileMenuOpen ? "CLOSE" : "MENU"}
          </span>
          {mobileMenuOpen ? <X size={18} className="stroke-black" /> : <Menu size={18} className="stroke-black" />}
        </button>
      </div>

      {/* Expanding Mobile Menu Container Inside Navbar */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out w-full ${
          mobileMenuOpen
            ? "max-h-[380px] opacity-100 mt-5 pt-5 border-t-2 border-border-primary"
            : "max-h-0 opacity-0 mt-0 pt-0 overflow-hidden"
        }`}
      >
        <div className="flex flex-col gap-3 font-mono text-xs font-bold">
          <a
            href="#skills"
            className="px-4 py-3 rounded-xl text-accent-primary bg-surface-muted border border-border-primary hover:bg-black flex items-center justify-between"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>01 // TECHNICAL ARSENAL</span>
            <ArrowUpRight size={14} />
          </a>
          <a
            href="#work"
            className="px-4 py-3 rounded-xl text-accent-primary bg-surface-muted border border-border-primary hover:bg-black flex items-center justify-between"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>02 // FEATURED PROJECTS</span>
            <ArrowUpRight size={14} />
          </a>
          <a
            href="https://github.com/DawoodHussain-Repo"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-3 rounded-xl text-accent-primary bg-surface-muted border border-border-primary hover:bg-black flex items-center justify-between"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>03 // GITHUB REPOSITORIES</span>
            <ArrowUpRight size={14} />
          </a>
          <a
            href="/Dawood-Hussain.pdf"
            download="Dawood-Hussain-Resume.pdf"
            className="mt-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Button variant="primary" size="default" className="w-full justify-center">
              <Download size={15} />
              <span>DOWNLOAD CV</span>
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
}
