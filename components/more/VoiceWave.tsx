"use client"

import { useRef } from "react"
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap"

const BARS = 40
const TURN = Math.PI * 2

/** Height of bar i at time t, from 0 to 1. Repeats exactly when t goes from 0 to 1. */
function level(i: number, t: number) {
  const phrase = 0.5 + 0.5 * Math.sin(TURN * ((i / BARS) * 1.6 - t))
  const syllable = Math.abs(Math.sin(i * 1.9 + TURN * 2 * t))
  const detail = 0.5 + 0.5 * Math.sin(i * 0.7 - TURN * 5 * t)
  return Math.max(0.14, (0.22 + 0.78 * phrase) * (0.25 + 0.5 * syllable + 0.25 * detail))
}

const rest = Array.from({ length: BARS }, (_, i) => level(i, 0))

/**
 * Each bar is two halves behind a mask, so it grows by translation and its round ends never stretch.
 * Decorative. Runs only while on screen.
 */
export function VoiceWave({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const setters = (half: string) =>
          gsap.utils.toArray<HTMLElement>(`[data-half="${half}"]`, root.current).map((el) => gsap.quickSetter(el, "yPercent"))
        const up = setters("top")
        const down = setters("bottom")
        const clock = { t: 0 }
        gsap.to(clock, {
          t: 1,
          duration: 9,
          ease: "none",
          repeat: -1,
          onUpdate: () => {
            for (let i = 0; i < BARS; i++) {
              // A half is twice as tall as its mask, hence 50 and not 100.
              const shift = (rest[i] - level(i, clock.t)) * 50
              up[i](shift)
              down[i](-shift)
            }
          },
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
        })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} aria-hidden="true" className={`flex gap-[1.1%] ${className}`}>
      {rest.map((l, i) => {
        const inset = `${((1 - l) * 100).toFixed(2)}%`
        return (
          <div key={i} className={`flex-1 ${i >= 20 ? "max-md:hidden" : ""}`}>
            <div className="relative h-1/2 overflow-hidden">
              <div data-half="top" style={{ top: inset }} className="absolute inset-x-0 h-[200%] rounded-full bg-lime-400" />
            </div>
            <div className="relative -mt-px h-1/2 overflow-hidden">
              <div data-half="bottom" style={{ bottom: inset }} className="absolute inset-x-0 h-[200%] rounded-full bg-lime-400" />
            </div>
          </div>
        )
      })}
    </div>
  )
}
