"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Footer } from "@/components/Footer";
import { ResumeWindow } from "@/components/ResumeWindow";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    // Update system clock status indicator if element exists
    function updateClock() {
      const now = new Date();
      const timeStr =
        now.getHours().toString().padStart(2, "0") +
        ":" +
        now.getMinutes().toString().padStart(2, "0") +
        ":" +
        now.getSeconds().toString().padStart(2, "0");
      const statusElement = document.querySelector(".system-status");
      if (statusElement) {
        statusElement.textContent = `SYS_UP: ${timeStr} | CPU: ${Math.floor(Math.random() * 20) + 5}%`;
      }
    }
    updateClock();
    const interval = setInterval(updateClock, 1000);

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-surface-base text-text-primary font-sans">
      <ResumeWindow isOpen={showResume} onClose={() => setShowResume(false)} />

      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          variant="primary"
          size="icon"
          className="fixed bottom-6 right-6 sm:bottom-10 sm:right-10 w-12 h-12 sm:w-14 sm:h-14 rounded-none z-modal shadow-elevated text-xl"
          aria-label="Scroll to top"
        >
          ↑
        </Button>
      )}

      <Header onResumeClick={() => setShowResume(true)} />

      <main>
        <HeroSection />

        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <SkillsSection />
        </div>

        <ProjectsSection />
      </main>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        <Footer />
      </div>
    </div>
  );
}
