"use client"

import { useRef, type ReactNode } from "react"
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap"

const sizes = {
  display: "text-display font-medium",
  title: "text-title font-medium",
  heading: "text-heading font-medium",
} as const

type Props = {
  as?: "h1" | "h2" | "h3"
  size?: keyof typeof sizes
  id?: string
  className?: string
  /** Lines rise out of a mask when the heading scrolls in. Turn off when a parent timeline owns it. */
  rise?: boolean
  children: ReactNode
}

export function Heading({ as: Tag = "h2", size = "title", id, className = "", rise = true, children }: Props) {
  const ref = useRef<HTMLHeadingElement>(null)

  useGSAP(() => {
    if (!rise) return
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, (_, contextSafe) => {
      const el = ref.current!
      let played = false
      gsap.set(el, { opacity: 0 })
      // Split only while it plays. A heading that stays split would have to be split and measured
      // again on every resize, and the page would keep the extra elements.
      // The safe wrapper must be the inner one: with the outer, the two contexts end up holding each other.
      const play = contextSafe!(() => {
        if (played) return
        played = true
        gsap.set(el, { clearProps: "opacity" })
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 115,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.09,
              onComplete: () => split.revert(),
            }),
        })
      }) as () => void
      ScrollTrigger.create({ trigger: el, start: "top 88%", onEnter: play })
    })
  })

  return (
    <Tag ref={ref} id={id} className={`font-display ${sizes[size]} ${SPLIT_ROOM} ${className}`}>
      {children}
    </Tag>
  )
}

/** Gives split lines room for descenders inside their mask without changing the line height. */
export const SPLIT_ROOM = "[&_.line]:pb-[0.16em] [&_.line-mask]:-mb-[0.16em]"
