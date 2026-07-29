"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, MapPin, Phone, ArrowRight, Github, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        ".hero-eyebrow",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
      )
        .fromTo(
          ".hero-title",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          ".hero-description",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          ".meta-item",
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          ".hero-actions",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
          "-=0.3"
        );

      if (profileRef.current) {
        gsap.fromTo(
          profileRef.current,
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            delay: 0.3,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="hero min-h-screen flex items-center justify-center pt-28 sm:pt-32 pb-16 sm:pb-20 font-sans bg-surface-base text-text-primary"
      ref={heroRef}
    >
      <div className="w-full max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 py-6 sm:py-12 md:py-16 flex flex-col lg:grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-20 items-center">
        
        {/* MOBILE VIEW ONLY: Horizontal Student Card (ON TOP BEFORE TEXT) */}
        <div className="block lg:hidden w-full max-w-md mx-auto order-1">
          <div className="w-full bg-accent-primary text-black p-4 rounded-2xl border-4 border-white shadow-[0_8px_25px_rgba(230,255,0,0.35)] flex flex-row items-center gap-4 font-sans">
            {/* Left Photo */}
            <div className="w-24 h-28 sm:w-28 sm:h-32 flex-shrink-0 rounded-xl overflow-hidden border-2 border-black bg-black relative">
              {!imageError ? (
                <img
                  src="/profile.jpg"
                  alt="Dawood Hussain"
                  className="w-full h-full object-cover grayscale contrast-120"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-2xl font-display font-extrabold text-accent-primary">
                  DH
                </div>
              )}
            </div>

            {/* Right Details */}
            <div className="flex-1 flex flex-col justify-between font-mono">
              <div className="flex items-center justify-between border-b border-black/80 pb-1 mb-1.5">
                <span className="text-[10px] font-extrabold text-black font-display tracking-wider">
                  FAST NUCES
                </span>
                <span className="text-[9px] font-bold px-1.5 py-0.5 bg-black text-accent-primary rounded">
                  22I-2410
                </span>
              </div>

              <div className="text-sm font-extrabold text-black font-display leading-tight mb-1">
                DAWOOD HUSSAIN
              </div>

              <div className="text-[10px] font-bold text-black/90 leading-tight mb-0.5">
                APPLIED AI & FULLSTACK
              </div>

              <div className="text-[9px] font-bold text-black/70 leading-tight mb-2">
                B.S. SE (CGPA 3.19 • 2026)
              </div>

              {/* Compact Barcode */}
              <div className="bg-white p-1.5 rounded-md border border-black flex flex-col items-center">
                <svg className="w-full h-5" viewBox="0 0 160 25" fill="none">
                  <rect x="0" y="0" width="3" height="25" fill="black" />
                  <rect x="5" y="0" width="1" height="25" fill="black" />
                  <rect x="8" y="0" width="4" height="25" fill="black" />
                  <rect x="15" y="0" width="2" height="25" fill="black" />
                  <rect x="20" y="0" width="5" height="25" fill="black" />
                  <rect x="28" y="0" width="2" height="25" fill="black" />
                  <rect x="33" y="0" width="1" height="25" fill="black" />
                  <rect x="37" y="0" width="4" height="25" fill="black" />
                  <rect x="44" y="0" width="6" height="25" fill="black" />
                  <rect x="53" y="0" width="2" height="25" fill="black" />
                  <rect x="58" y="0" width="3" height="25" fill="black" />
                  <rect x="64" y="0" width="1" height="25" fill="black" />
                  <rect x="68" y="0" width="5" height="25" fill="black" />
                  <rect x="76" y="0" width="2" height="25" fill="black" />
                  <rect x="81" y="0" width="4" height="25" fill="black" />
                  <rect x="88" y="0" width="1" height="25" fill="black" />
                  <rect x="92" y="0" width="3" height="25" fill="black" />
                  <rect x="98" y="0" width="5" height="25" fill="black" />
                  <rect x="106" y="0" width="2" height="25" fill="black" />
                  <rect x="111" y="0" width="4" height="25" fill="black" />
                  <rect x="118" y="0" width="1" height="25" fill="black" />
                  <rect x="122" y="0" width="6" height="25" fill="black" />
                  <rect x="131" y="0" width="2" height="25" fill="black" />
                  <rect x="136" y="0" width="3" height="25" fill="black" />
                  <rect x="142" y="0" width="1" height="25" fill="black" />
                  <rect x="146" y="0" width="5" height="25" fill="black" />
                  <rect x="154" y="0" width="2" height="25" fill="black" />
                </svg>
                <span className="text-[7px] font-extrabold text-black tracking-widest uppercase">
                  ID: 22I-2410
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Left Narrative — ORDER-2 ON MOBILE, ORDER-1 ON DESKTOP */}
        <div className="hero-left flex flex-col justify-center items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          
          <div className="hero-eyebrow text-xs sm:text-sm font-mono font-bold tracking-widest uppercase mb-4 sm:mb-6 text-accent-primary">
            SOFTWARE ENGINEERING GRADUATE • APPLIED AI & FULLSTACK
          </div>

          <h1 className="hero-title text-4xl sm:text-7xl md:text-8xl lg:text-[6.5rem] leading-[0.88] uppercase tracking-tight text-text-primary mb-6">
            <span className="font-display font-extrabold block">Dawood</span>
            <span className="font-sans font-bold italic text-accent-primary block tracking-normal">Hussain</span>
          </h1>

          <p className="hero-description text-sm sm:text-lg text-text-muted leading-relaxed mb-6 sm:mb-8 max-w-xl font-sans font-medium">
            Software Engineering graduate from FAST NUCES building applied AI systems
            from prototype to production. Founder of LeadTrail (AI RFQ triage SaaS);
            specializing in fullstack engineering, LLMs, RAG, and agentic AI.
          </p>

          <div className="hero-meta flex flex-col gap-3.5 sm:gap-4 py-5 sm:py-6 my-2 border-y border-border-primary w-full max-w-md items-center lg:items-start font-sans">
            <div className="meta-item flex items-center gap-3 text-xs sm:text-base text-text-primary font-bold">
              <MapPin size={18} className="flex-shrink-0 text-accent-primary" />
              <span>Lahore, Pakistan</span>
            </div>
            <div className="meta-item flex items-center gap-3 text-xs sm:text-base text-text-primary font-bold">
              <Mail size={18} className="flex-shrink-0 text-accent-primary" />
              <a href="mailto:dawood90999@gmail.com" className="hover:text-accent-primary transition-colors">
                dawood90999@gmail.com
              </a>
            </div>
            <div className="meta-item flex items-center gap-3 text-xs sm:text-base text-text-primary font-bold">
              <Phone size={18} className="flex-shrink-0 text-accent-primary" />
              <a href="tel:+923054449099" className="hover:text-accent-primary transition-colors">
                +92 305 444 9099
              </a>
            </div>
          </div>

          <div className="hero-actions flex flex-col sm:flex-row gap-4 mt-6 w-full sm:w-auto">
            <a href="#work" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full sm:w-auto justify-center">
                <span>View Projects</span>
                <ArrowRight size={18} />
              </Button>
            </a>
            <a
              href="https://github.com/DawoodHussain-Repo"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button variant="secondary" size="lg" className="w-full sm:w-auto justify-center">
                <Github size={18} />
                <span>GitHub</span>
              </Button>
            </a>
          </div>
        </div>

        {/* DESKTOP VIEW ONLY: Vertical 3D Student ID Card */}
        <div className="hero-center hidden lg:flex flex-col items-center order-2" ref={profileRef}>
          <div className="w-[410px] bg-accent-primary text-black p-6 lg:p-7 rounded-2xl border-4 border-white shadow-[0_12px_45px_rgba(230,255,0,0.35)] relative overflow-hidden font-sans group hover:scale-[1.02] transition-all duration-300">
            
            {/* Top ID Card Header Strip */}
            <div className="flex items-center justify-between pb-3.5 border-b-2 border-black mb-5">
              <div className="flex items-center gap-2">
                <ShieldCheck size={22} className="text-black" />
                <span className="font-display font-extrabold text-sm tracking-wider uppercase text-black">
                  FAST NUCES ISLAMABAD
                </span>
              </div>
              <span className="font-mono text-xs font-extrabold px-2.5 py-1 bg-black text-accent-primary rounded-md">
                STUDENT ID
              </span>
            </div>

            {/* Photo */}
            <div className="w-full h-64 rounded-xl overflow-hidden border-2 border-black bg-black mb-5 relative shadow-subtle group-hover:shadow-elevated transition-shadow">
              {!imageError ? (
                <img
                  src="/profile.jpg"
                  alt="Dawood Hussain"
                  className="w-full h-full object-cover grayscale contrast-120 group-hover:grayscale-0 transition-all duration-500"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl font-display font-extrabold text-accent-primary">
                  DH
                </div>
              )}
              <div className="absolute bottom-2 left-2 bg-black/80 px-2.5 py-1 text-[10px] font-mono font-bold text-accent-primary border border-accent-primary rounded">
                SYS_VERIFIED // 22I-2410
              </div>
            </div>

            {/* Information Stack */}
            <div className="bg-black/10 p-4 rounded-xl border border-black/30 mb-5 font-mono flex flex-col gap-2">
              <div className="flex justify-between items-baseline">
                <span className="text-[10px] font-bold text-black/70 uppercase">MEMBER NAME:</span>
                <span className="text-base font-extrabold text-black font-display tracking-tight">
                  DAWOOD HUSSAIN
                </span>
              </div>

              <div className="flex justify-between items-baseline">
                <span className="text-[10px] font-bold text-black/70 uppercase">SPECIALIZATION:</span>
                <span className="text-xs font-bold text-black">
                  APPLIED AI & FULLSTACK
                </span>
              </div>

              <div className="flex justify-between items-baseline">
                <span className="text-[10px] font-bold text-black/70 uppercase">DEGREE & CGPA:</span>
                <span className="text-xs font-bold text-black">
                  B.S. SE (CGPA 3.19 • 2026)
                </span>
              </div>
            </div>

            {/* White Container with QR Code & Barcode */}
            <div className="bg-white p-4 rounded-xl border-2 border-black flex items-center justify-between gap-4">
              {/* QR Code Graphic */}
              <div className="w-14 h-14 bg-black p-1.5 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-full h-full text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v2h-3v-2zm-3 0h2v3h-2v-3zm3 3h3v5h-3v-5zm-3 2h2v3h-2v-3zm0 3h5v2h-5v-2z" />
                </svg>
              </div>

              {/* Barcode Lines & ID Tag */}
              <div className="flex flex-col items-center flex-1">
                <svg className="w-full h-9" viewBox="0 0 160 36" fill="none">
                  <rect x="0" y="0" width="3" height="36" fill="black" />
                  <rect x="5" y="0" width="1" height="36" fill="black" />
                  <rect x="8" y="0" width="4" height="36" fill="black" />
                  <rect x="15" y="0" width="2" height="36" fill="black" />
                  <rect x="20" y="0" width="5" height="36" fill="black" />
                  <rect x="28" y="0" width="2" height="36" fill="black" />
                  <rect x="33" y="0" width="1" height="36" fill="black" />
                  <rect x="37" y="0" width="4" height="36" fill="black" />
                  <rect x="44" y="0" width="6" height="36" fill="black" />
                  <rect x="53" y="0" width="2" height="36" fill="black" />
                  <rect x="58" y="0" width="3" height="36" fill="black" />
                  <rect x="64" y="0" width="1" height="36" fill="black" />
                  <rect x="68" y="0" width="5" height="36" fill="black" />
                  <rect x="76" y="0" width="2" height="36" fill="black" />
                  <rect x="81" y="0" width="4" height="36" fill="black" />
                  <rect x="88" y="0" width="1" height="36" fill="black" />
                  <rect x="92" y="0" width="3" height="36" fill="black" />
                  <rect x="98" y="0" width="5" height="36" fill="black" />
                  <rect x="106" y="0" width="2" height="36" fill="black" />
                  <rect x="111" y="0" width="4" height="36" fill="black" />
                  <rect x="118" y="0" width="1" height="36" fill="black" />
                  <rect x="122" y="0" width="6" height="36" fill="black" />
                  <rect x="131" y="0" width="2" height="36" fill="black" />
                  <rect x="136" y="0" width="3" height="36" fill="black" />
                  <rect x="142" y="0" width="1" height="36" fill="black" />
                  <rect x="146" y="0" width="5" height="36" fill="black" />
                  <rect x="154" y="0" width="2" height="36" fill="black" />
                </svg>
                <div className="font-mono text-[10px] font-extrabold text-black tracking-widest uppercase mt-0.5">
                  ID: 22I-2410 // FAST-NUCES-AI-2026
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
