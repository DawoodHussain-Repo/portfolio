"use client"

import { useRef, type ReactNode } from "react"
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap"

type Props = {
  className?: string
  /** Travel in px. */
  y?: number
  stagger?: number
  children: ReactNode
}

/**
 * Lifts its content in once on scroll. Marks the items to stagger with `data-reveal`;
 * without any, the wrapper itself moves. Do not wrap pinned elements: transforms break pinning.
 */
export function Reveal({ className, y = 36, stagger = 0.08, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const marked = gsap.utils.toArray<HTMLElement>("[data-reveal]", ref.current)
        const items = marked.length ? marked : [ref.current!]
        // Opacity only, so items below the fold stay reachable by keyboard.
        gsap.set(items, { opacity: 0, y })
        ScrollTrigger.batch(items, {
          start: "top 90%",
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger,
              clearProps: "transform,opacity",
            }),
        })
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
