"use client"

import { useRef } from "react"
import { CloudArrowUp } from "@phosphor-icons/react/dist/ssr/CloudArrowUp"
import { Database } from "@phosphor-icons/react/dist/ssr/Database"
import { ListChecks } from "@phosphor-icons/react/dist/ssr/ListChecks"
import { TreeStructure } from "@phosphor-icons/react/dist/ssr/TreeStructure"
import { Wrench } from "@phosphor-icons/react/dist/ssr/Wrench"
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap"

const stages = [
  { name: "Requirements", Icon: ListChecks },
  { name: "Architecture", Icon: TreeStructure },
  { name: "Database", Icon: Database },
  { name: "Deployment", Icon: CloudArrowUp },
  { name: "After launch", Icon: Wrench },
]

const Icons = () => (
  <div className="flex h-full flex-col md:flex-row">
    {stages.map(({ name, Icon }) => (
      <span key={name} className="flex flex-1 items-center justify-center md:justify-start md:pl-6">
        <Icon className="size-7 md:size-8" />
      </span>
    ))}
  </div>
)

/** One track that fills with scroll: sideways from tablets up, downwards on phones. */
export function StageTrack({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const fill = (axis: "xPercent" | "yPercent", start: string, end: string) =>
        // The lime moves in while its icons move the other way, so they stay put and only get uncovered.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: "[data-track]", start, end, scrub: true },
          })
          .from("[data-fill]", { [axis]: -100 }, 0)
          .from("[data-fill-in]", { [axis]: 100 }, 0)
      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => void fill("xPercent", "top 85%", "bottom 42%"))
      mm.add(`${MOTION_OK} and (max-width: 767px)`, () => void fill("yPercent", "top 75%", "bottom 60%"))
    },
    { scope: root },
  )

  return (
    <div ref={root} className={`grid grid-cols-[4.5rem_1fr] gap-x-6 md:grid-cols-1 md:gap-y-5 ${className}`}>
      <ol className="order-2 flex flex-col md:order-1 md:flex-row">
        {stages.map(({ name }) => (
          <li key={name} className="flex h-24 items-center font-display text-heading font-medium md:h-auto md:flex-1 md:text-lead">
            {name}
          </li>
        ))}
      </ol>
      <div
        data-track
        aria-hidden="true"
        className="relative order-1 overflow-hidden rounded-edge rounded-b-dee bg-sunk md:order-2 md:h-28 md:rounded-l-edge md:rounded-r-dee"
      >
        <Icons />
        <div data-fill className="absolute inset-0 overflow-hidden rounded-edge rounded-b-dee bg-lime-400 text-coal-900 md:rounded-l-edge md:rounded-r-dee">
          <div data-fill-in className="h-full">
            <Icons />
          </div>
        </div>
      </div>
    </div>
  )
}
