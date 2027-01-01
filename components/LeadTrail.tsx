"use client"

import { useRef } from "react"
import { GithubLogo } from "@phosphor-icons/react/dist/ssr/GithubLogo"
import { ButtonLink } from "@/components/ui/Button"
import { Heading } from "@/components/ui/Heading"
import { Container, Section } from "@/components/ui/Section"
import { RequestSheets } from "@/components/work/RequestSheets"
import { NEEDLE } from "@/components/work/sceneMotion"
import { gsap, SplitText, useGSAP, MOTION_OK, SLIT } from "@/lib/gsap"
import { site } from "@/lib/site"

/** How far along the slit a sheet travels to its place. */
const TRAVEL = 70

export function LeadTrail() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root)
        const sheets = q("[data-sheet]")

        // Nothing is pinned: every sheet plays by itself as it comes into view.
        const arrive = (i: number) =>
          gsap
            .timeline({ scrollTrigger: { trigger: sheets[i], start: "top 84%" } })
            .from(sheets[i].firstElementChild, {
              x: SLIT.x * TRAVEL,
              y: SLIT.y * TRAVEL,
              opacity: 0,
              duration: 0.8,
              ease: "expo.out",
            })

        arrive(0).from(q("[data-slab]"), { scaleX: 0, duration: 0.45, ease: "power3.out", stagger: 0.1 }, 0.25)

        // The words leave the email and land in their fields. Measured at take-off, so it fits any layout.
        const gap = (axis: "left" | "top") => (_: number, field: HTMLElement) =>
          q(`[data-found="${field.dataset.detail}"]`)[0].getBoundingClientRect()[axis] - field.getBoundingClientRect()[axis]
        const fields = q("[data-detail]")
        arrive(1)
          .from(fields, { opacity: 0, duration: 0.01, stagger: 0.12 }, 0.45)
          .from(
            fields,
            { x: gap("left"), y: gap("top"), duration: 0.9, ease: "power3.inOut", stagger: 0.12, immediateRender: false },
            0.45,
          )

        arrive(2).from(q("[data-needle]"), { rotation: -125, svgOrigin: NEEDLE, duration: 1.6, ease: "elastic.out(1, 0.45)" }, 0.3)

        // The pencil crosses the sheet and the reply appears behind it. The split is undone afterwards.
        const reply = q("[data-reply]")[0]
        const split = SplitText.create(reply, { type: "words" })
        arrive(3)
          .from(split.words, { opacity: 0, duration: 0.15, ease: "none", stagger: { amount: 1.2 } }, 0.35)
          .from(q("[data-pen]"), { x: () => -reply.offsetWidth * 0.8, duration: 1.35, ease: "sine.inOut" }, 0.35)
          .from(q("[data-pen] svg"), { y: -14, duration: 0.15, ease: "sine.inOut", yoyo: true, repeat: 8 }, 0.35)
          .call(() => split.revert())
      })
    },
    { scope: root },
  )

  return (
    <Section
      ref={root}
      id="leadtrail"
      tone="coal"
      corner="right"
      aria-labelledby="leadtrail-title"
      className="overflow-x-clip"
    >
      <Container className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <Heading id="leadtrail-title">
            LeadTrail
          </Heading>
          <p className="mt-6 max-w-lg text-lead">
            Industrial fastener distributors receive requests for quotes. LeadTrail reads them, scores the lead and
            drafts a reply.
          </p>
          <p className="mt-5 max-w-lg text-muted">
            I founded it and built it alone, including pricing, tiered subscriptions and outreach to real prospects.
            It runs on FastAPI and TanStack Start, deployed to Fly.io and Vercel.
          </p>
          <ButtonLink href={site.github} variant="quiet" icon={<GithubLogo />} className="mt-9">
            See my GitHub
          </ButtonLink>
        </div>

        <figure className="lg:col-span-7">
          <figcaption className="mb-4 ml-[9%] text-sm text-muted lg:ml-[15%] xl:ml-[24%]">
            Example request, written for this page.
          </figcaption>
          <RequestSheets />
        </figure>
      </Container>
    </Section>
  )
}
