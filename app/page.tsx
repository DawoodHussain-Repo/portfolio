"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { Marquee } from "@/components/Marquee";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Footer } from "@/components/Footer";
import { ResumeWindow } from "@/components/ResumeWindow";
import { Button } from "@/components/ui/button";
import GradualBlur from "@/components/GradualBlur";

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-surface-base text-text-primary font-sans relative">
      <ResumeWindow isOpen={showResume} onClose={() => setShowResume(false)} />

      {/* Reduced Intensity Gradual Blur Page-Footer Overlay */}
      <GradualBlur
        preset="page-footer"
        height="4rem"
        strength={1}
        divCount={4}
        curve="bezier"
        exponential={false}
        opacity={0.5}
        zIndex={1000}
      />

      {/* Scroll-To-Top Button Elevated Above Blur Overlay (z-[9999]) */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          variant="primary"
          size="icon"
          className="fixed bottom-6 right-6 sm:bottom-10 sm:right-10 w-12 h-12 sm:w-14 sm:h-14 z-[9999] shadow-[0_4px_0_0_#FFFFFF] text-xl cursor-pointer"
          aria-label="Scroll to top"
        >
          ↑
        </Button>
      )}

      <Header onResumeClick={() => setShowResume(true)} />

      <main>
        <HeroSection />

        <Marquee />

        <SkillsSection />

        <ProjectsSection />
      </main>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        <Footer />
      </div>
    </div>
  );
}
