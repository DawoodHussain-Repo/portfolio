"use client"

import { useRef } from "react"
import { Heading } from "@/components/ui/Heading"
import { Reveal } from "@/components/ui/Reveal"
import { Container, Section } from "@/components/ui/Section"
import { Retrieval } from "@/components/work/Retrieval"
import { TestField } from "@/components/work/TestField"
import { gsap, useGSAP, MOTION_OK, SLIT } from "@/lib/gsap"

/** The figure for screen readers, and a copy for the eye that counts up. */
function Rate({ value, className }: { value: string; className: string }) {
  return (
    <span className={`block font-display font-medium tabular-nums ${className}`}>
      <span className="sr-only">{value}%</span>
      <span aria-hidden="true" data-count={value}>
        {value}%
      </span>
    </span>
  )
}

export function Gater() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const counters = gsap.utils.toArray<HTMLElement>("[data-count]")

        // Rows drop in from the bottom up while the figure counts with them.
        gsap.utils.toArray<HTMLElement>("[data-result]").forEach((result) => {
          const q = gsap.utils.selector(result)
          const counter = q("[data-count]")[0] as HTMLElement
          const count = { value: 0 }
          const write = () => void (counter.textContent = `${count.value.toFixed(2)}%`)
          write()

          const tl = gsap
            .timeline({ scrollTrigger: { trigger: counter, start: "bottom 72%" } })
            .to(count, { value: Number(counter.dataset.count), duration: 1.9, ease: "power2.out", onUpdate: write }, 0)
          q("svg").forEach((svg) => {
            tl.from(
              svg.querySelectorAll("[data-fill]"),
              { y: -5, opacity: 0, duration: 0.6, ease: "expo.out", stagger: { amount: 1.3 } },
              0,
            )
          })
        })

        // The two panels slide past each other along the slit and lock. Stacked on phones, they close in instead.
        const travel = () => (window.innerWidth < 1024 ? -40 : 110)
        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: "[data-panels]",
              start: "top 95%",
              end: "top 45%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .from("[data-panel='a']", { x: () => SLIT.x * travel(), y: () => SLIT.y * travel() }, 0)
          .from("[data-panel='b']", { x: () => -SLIT.x * travel(), y: () => -SLIT.y * travel() }, 0)

        return () => counters.forEach((c) => (c.textContent = `${c.dataset.count}%`))
      })
    },
    { scope: root },
  )

  return (
    <Section ref={root} id="gater" tone="lime" corner="left" aria-labelledby="gater-title" className="overflow-x-clip">
      <Container>
        <Heading id="gater-title" className="max-w-[10em]">
          GATeR repairs broken Java tests
        </Heading>

        <figure className="mt-14 md:mt-20">
          <div data-result>
            <p className="lg:flex lg:items-end lg:gap-8">
              <Rate value="98.59" className="-ml-[0.03em] text-[clamp(4.5rem,23vw,19rem)] leading-[0.82] tracking-[-0.05em] lg:text-[clamp(4.5rem,19vw,19rem)]" />
              <span className="mt-5 block max-w-[16em] text-lead text-balance lg:mt-0">of repaired tests compiled, using GATeR</span>
            </p>
            <div className="mt-8 md:mt-12">
              <TestField cols={34} solid={1190} className="md:hidden" />
              <TestField cols={71} solid={1190} className="max-md:hidden" />
            </div>
          </div>

          <div data-result className="mt-14 grid gap-6 md:mt-20 md:grid-cols-12 md:items-end md:gap-12">
            <p className="md:col-span-4">
              <span className="block text-lead">Baseline</span>
              <Rate value="87.90" className="mt-1 text-title" />
            </p>
            <div className="md:col-span-8">
              <TestField cols={71} solid={1061} />
            </div>
          </div>

          <figcaption className="mt-8 max-w-[60ch] text-sm">
            Each square is one of 1,207 test cases. Solid squares compiled after repair. Counts worked out from the
            rates.
          </figcaption>
        </figure>

        <div data-panels className="mt-24 md:mt-36">
          <Retrieval />
        </div>

        <Reveal className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-12 lg:gap-12">
          <p data-reveal className="max-w-[24em] font-display text-heading font-medium lg:col-span-7">
            A LangChain RAG pipeline uses both to rewrite the broken test method.
          </p>
          <p data-reveal className="max-w-[34em] text-lead lg:col-span-5">
            I led the technical work in a team of four for our final year project, and ran ablation studies to measure
            what each part contributed.
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}
