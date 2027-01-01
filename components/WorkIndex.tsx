"use client"

import { useRef, useState } from "react"
import { ArrowDown } from "@phosphor-icons/react/dist/ssr/ArrowDown"
import { Heading } from "@/components/ui/Heading"
import { Container, Section } from "@/components/ui/Section"
import { playScene } from "@/components/work/sceneMotion"
import { Scene } from "@/components/work/scenes"
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap"

const DESKTOP = "(min-width: 1024px)"

const work = [
  {
    href: "#leadtrail",
    name: "LeadTrail",
    what: "Sorts quote requests for industrial fastener distributors. I founded it and built it solo.",
    stack: "FastAPI, TanStack Start, Claude, LangChain",
    year: "2026 to now",
    alt: "Drawing: a quote request for hex bolts, a dial that scores the lead and a pencil drafting the reply.",
  },
  {
    href: "#gater",
    name: "GATeR",
    what: "Repairs broken Java test methods. I led development on a four-person final year project.",
    stack: "Python, Kuzu, LanceDB, LangChain",
    year: "2025 to 2026",
    alt: "Drawing: a broken mug put back together with a plaster that says @Test. 98.59% of repaired tests compiled, against an 87.90% baseline.",
  },
  {
    href: "#docintel",
    name: "DocIntel",
    what: "Takes a PDF contract and returns a structured analysis of its risks.",
    stack: "Next.js, LangChain.js, Groq, Vercel",
    year: "2026",
    alt: "Drawing: a reading glass on a contract, with flags for a dangerous clause, a missing protection and vague wording.",
  },
  {
    href: "#image-translation",
    name: "Image translation",
    what: "Translates the text inside an image and puts it back into the original layout.",
    stack: "FastAPI, Tesseract OCR, Gemini API, Pillow",
    year: "2026",
    alt: "Drawing: a poster whose word Bonjour has been peeled off and painted over with Hello.",
  },
  {
    href: "#converso",
    name: "Converso",
    what: "Real-time voice conversations with AI. Built end to end, not yet launched to paying users.",
    stack: "Next.js, Supabase, Vapi AI, Clerk",
    year: "2025",
    alt: "Drawing: a microphone and two speech bubbles with sound waves that take turns.",
  },
]

export function WorkIndex() {
  const root = useRef<HTMLDivElement>(null)
  const scene = useRef<gsap.core.Timeline | null>(null)
  const onScreen = useRef(false)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // Which project is on screen is state, not motion, so it also runs with reduced motion.
      mm.add(DESKTOP, () => {
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row, i) => {
          ScrollTrigger.create({
            trigger: row,
            start: "top center",
            end: "bottom center",
            onToggle: (self) => self.isActive && setActive(i),
          })
        })
        // One trigger for the whole panel: its drawing only runs while somebody can see it.
        ScrollTrigger.create({
          trigger: "[data-panel-track]",
          start: "top 75%",
          end: "bottom top",
          onToggle: (self) => {
            onScreen.current = self.isActive
            scene.current?.paused(!self.isActive)
          },
        })
      })
      // Small screens: each row plays its own drawing and rests when it leaves.
      mm.add(`${MOTION_OK} and (max-width: 1023px)`, () => {
        gsap.utils.toArray<SVGSVGElement>("[data-inline] svg").forEach((svg) => {
          playScene(svg, {
            scrollTrigger: { trigger: svg, start: "top 82%", end: "bottom top", toggleActions: "play pause resume pause" },
          })
        })
      })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(`${MOTION_OK} and ${DESKTOP}`, () => {
        const svg = root.current!.querySelector<SVGSVGElement>(`[data-stage="${active}"] svg`)!
        scene.current = playScene(svg, { paused: !onScreen.current })
        return () => void (scene.current = null)
      })
    },
    { scope: root, dependencies: [active], revertOnUpdate: true },
  )

  return (
    <Section id="work" tone="soft" corner="left" aria-labelledby="work-title">
      <Container>
        <Heading id="work-title">Selected work</Heading>
        <div ref={root} className="mt-12 lg:mt-20 lg:grid lg:grid-cols-12 lg:gap-12">
          <ul className="space-y-16 lg:col-span-6 lg:space-y-0 lg:pb-24">
            {work.map((item, i) => {
              const on = active === i
              return (
                <li key={item.href} data-row className="lg:flex lg:min-h-72 lg:items-center lg:border-b lg:border-line">
                  <a
                    href={item.href}
                    onFocus={() => setActive(i)}
                    onPointerMove={(e) => e.pointerType === "mouse" && (e.movementX || e.movementY) && !on && setActive(i)}
                    className="group block w-full rounded-edge lg:py-8"
                  >
                    <h3 className="font-display text-heading font-medium">
                      <span className="relative isolate inline-block px-1 -ml-1">
                        <span
                          aria-hidden="true"
                          className={`absolute inset-0 -z-10 origin-left bg-lime-400 transition-transform duration-300 ease-lock group-hover:scale-x-100 motion-reduce:transition-none ${on ? "lg:scale-x-100" : ""} scale-x-0`}
                        />
                        <span className={`transition-colors group-hover:text-coal-900 ${on ? "lg:text-coal-900" : ""}`}>
                          {item.name}
                        </span>
                      </span>
                    </h3>
                    <p className="mt-3 max-w-md text-lead text-muted">{item.what}</p>
                    <p className="mt-4 text-sm font-medium">{item.stack}</p>
                    <p className="mt-1 flex items-center justify-between gap-4 text-sm text-muted tabular-nums">
                      {item.year}
                      <ArrowDown
                        aria-hidden="true"
                        weight="bold"
                        className="size-6 shrink-0 text-ink transition-transform duration-300 ease-lock group-hover:translate-y-1.5 motion-reduce:transform-none"
                      />
                    </p>
                  </a>
                  <div data-inline className="mt-5 rounded-edge rounded-br-card bg-lime-400 p-4 sm:p-8 lg:hidden">
                    <Scene id={item.href.slice(1)} label={item.alt} className="mx-auto block h-auto w-full max-w-md" />
                  </div>
                </li>
              )
            })}
          </ul>

          <div data-panel-track className="hidden lg:col-span-6 lg:block">
            <div
              className="sticky top-28 h-[min(40rem,calc(100svh-9rem))] rounded-edge rounded-br-card bg-lime-400"
            >
              {work.map((item, i) => (
                <div
                  key={item.href}
                  data-stage={i}
                  className={`absolute inset-0 p-8 xl:p-12 ${active === i ? "" : "invisible"}`}
                >
                  <Scene id={item.href.slice(1)} label={item.alt} className="size-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
