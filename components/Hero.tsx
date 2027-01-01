"use client"

import { useRef } from "react"
import { ArrowDown } from "@phosphor-icons/react/dist/ssr/ArrowDown"
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple"
import { ProjectDoodles } from "@/components/hero/ProjectDoodles"
import { Mascot } from "@/components/Mascot"
import { ButtonLink } from "@/components/ui/Button"
import { Heading } from "@/components/ui/Heading"
import { Section } from "@/components/ui/Section"
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap"
import { site } from "@/lib/site"

/** Keeps both buttons on one line down to 320px. */
const tight = "max-sm:gap-3! max-[400px]:gap-2! max-[400px]:px-3.5! max-[340px]:text-sm!"

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      // The timelines own visibility from here. Same frame, so nothing flashes.
      // The doodle of Dawood draws itself, see Mascot.tsx.
      delete document.documentElement.dataset.intro

      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, (_, contextSafe) => {
        SplitText.create("h1", {
          type: "lines",
          mask: "lines",
          linesClass: "line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, { yPercent: 115, duration: 1.2, ease: "expo.out", stagger: 0.1, delay: 0.1 }),
        })
        gsap.from("[data-hero-in]", { opacity: 0, y: 20, duration: 0.8, ease: "power3.out", stagger: 0.1, delay: 0.4 })

        // Each project doodle draws itself once, and again under the pointer or on focus.
        const intro = gsap.timeline({ delay: 1.1 })
        const undo = gsap.utils.toArray<HTMLElement>("[data-sketch]").map((link, i) => {
          const q = gsap.utils.selector(link)
          const sketch = gsap
            .timeline({ paused: true })
            .from(q("[data-line]"), { drawSVG: 0, duration: 0.6, ease: "power2.inOut", stagger: 0.07 }, 0)
            .from(q("[data-tint]"), { opacity: 0, x: -14, duration: 0.45, ease: "power3.out" }, 0.4)
          intro
            .from(link, { opacity: 0, duration: 0.25, ease: "none" }, i * 0.14)
            .call(() => void sketch.play(), undefined, i * 0.14)

          const again = contextSafe!(() => {
            if (sketch.progress() === 1) sketch.restart()
          }) as () => void
          link.addEventListener("pointerenter", again)
          link.addEventListener("focus", again)
          return () => {
            link.removeEventListener("pointerenter", again)
            link.removeEventListener("focus", again)
          }
        })
        return () => undo.forEach((off) => off())
      })
    },
    { scope: root },
  )

  return (
    // The next section slides up over the last `hook` of this one, so that much is added to the screen height.
    <Section
      ref={root}
      id="top"
      flush
      className="flex min-h-[calc(100svh+var(--spacing-hook))] flex-col overflow-x-clip pb-[calc(var(--spacing-hook)+1.25rem)]"
    >
      <div className="wrap flex grow flex-col items-center pt-[5.5rem] text-center md:pt-[clamp(5.5rem,12.5svh,6.5rem)]">
        <Heading
          as="h1"
          size="display"
          rise={false}
          className="intro:opacity-0 max-w-[8.2em] landscape:max-w-[12.6em] text-[length:clamp(2.35rem,min(11.8vw,11svh),7rem)]! lg:max-w-[12.6em] lg:text-[length:clamp(2.75rem,min(7.5vw,10.5svh),8rem)]!"
        >
          Applied AI, from prototype to production
        </Heading>
        <p data-hero-in className="intro:opacity-0 mt-[clamp(0.9rem,2.6svh,1.75rem)] max-w-[35rem] text-lead text-pretty text-muted max-[400px]:text-base lg:max-w-[42rem] xl:max-w-[48rem]">
          I’m {site.name}, a software engineer in Lahore. I founded LeadTrail, which sorts quote requests for industrial
          fastener distributors.
        </p>
        <div data-hero-in className="intro:opacity-0 mt-5 flex flex-wrap justify-center gap-2 sm:gap-3">
          <ButtonLink href="#work" icon={<ArrowDown />} className={tight}>
            See my work
          </ButtonLink>
          <ButtonLink href={`mailto:${site.email}`} variant="solid" icon={<EnvelopeSimple />} className={tight}>
            Email me
          </ButtonLink>
        </div>

        {/* He takes all the height that is left. His desk is one line across the page. */}
        <div className="intro:opacity-0 relative mt-4 min-h-60 w-full grow">
          <ProjectDoodles />
          <Mascot className="absolute inset-0 size-full" />
        </div>
      </div>
    </Section>
  )
}
