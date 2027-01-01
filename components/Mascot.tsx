"use client"

import { useRef } from "react"
import { DoodleArt } from "@/components/hero/DoodleArt"
import { gsap, useGSAP, MOTION_OK, SLIT } from "@/lib/gsap"

/** The joint of the waving arm, in drawing units. See DoodleArt.tsx. */
const ELBOW = "472 610"

/**
 * An ink doodle of Dawood at his laptop. The markup is the finished drawing, so it stands
 * without JavaScript. His body and head never move: only the eyes, face, one forearm and steam do.
 * Hover or tap and he waves. That is a bonus and carries no information.
 */
export function Mascot({ className = "" }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      const svg = root.current!
      const person = svg.querySelector("[data-person]")!
      const q = gsap.utils.selector(svg)
      const mm = gsap.matchMedia()

      const smile = (on: boolean) => {
        gsap.set(q("[data-calm]"), { autoAlpha: on ? 0 : 1 })
        gsap.set(q("[data-happy]"), { autoAlpha: on ? 1 : 0 })
      }

      mm.add(
        {
          motion: MOTION_OK,
          reduce: "(prefers-reduced-motion: reduce)",
          fine: "(hover: hover) and (pointer: fine)",
        },
        (context, contextSafe) => {
          const { motion, fine } = context.conditions!
          const safe = contextSafe as <T extends (...args: never[]) => void>(fn: T) => T

          // Reduced motion: nothing moves, a tap only swaps the face for a moment.
          if (!motion) {
            let back: gsap.core.Tween | undefined
            const onTap = safe(() => {
              back?.kill()
              smile(true)
              back = gsap.delayedCall(1.2, smile, [false])
            })
            person.addEventListener("click", onTap)
            return () => person.removeEventListener("click", onTap)
          }

          const arm = q("[data-arm]")
          const brows = q("[data-brows]")

          const wave = () =>
            gsap
              .timeline()
              .call(smile, [true], 0.1)
              .to(brows, { y: -7, duration: 0.25, ease: "back.out(2)" }, 0.05)
              .to(arm, { rotation: 104, svgOrigin: ELBOW, duration: 0.55, ease: "back.out(1.4)" }, 0)
              .to(arm, { rotation: 90, svgOrigin: ELBOW, duration: 0.17, ease: "sine.inOut", yoyo: true, repeat: 5 }, 0.55)
              .to(arm, { rotation: 0, svgOrigin: ELBOW, duration: 0.5, ease: "power3.inOut" }, 1.75)
              .set(q("[data-elbow]"), { autoAlpha: 1 }, 0.16)
              .set(q("[data-elbow]"), { autoAlpha: 0 }, 2.02)
              .to(brows, { y: 0, duration: 0.3, ease: "power2.out" }, 1.85)
              .call(smile, [false], 2)

          // The pen starts at the tangle and runs both ways until the desk spans the page. Then he is drawn behind it.
          const draw = gsap
            .timeline({ paused: true, defaults: { ease: "power2.inOut" } })
            .from(q("[data-desk]"), { drawSVG: "34% 34%", duration: 2, ease: "power1.inOut" }, 0)
            .from(q("[data-head] [data-blot]"), { drawSVG: 0, duration: 0.9, stagger: 0.15 }, 0.35)
            .from(q("[data-head] [data-ink]"), { drawSVG: 0, duration: 0.5, stagger: 0.05 }, 0.6)
            .from(q("[data-body] [data-ink]"), { drawSVG: 0, duration: 0.6, stagger: 0.04 }, 0.7)
            .from(q("[data-laptop] [data-ink]"), { drawSVG: 0, fillOpacity: 0, duration: 0.7, stagger: 0.1 }, 0.9)
            .from(q("[data-prop] [data-ink]"), { drawSVG: 0, duration: 0.5, stagger: 0.05 }, 1.1)
            .from(q("[data-fill]"), { opacity: 0, duration: 0.3, ease: "none" }, 1.05)
            .from(q("[data-blot]"), { fillOpacity: 0, duration: 0.3, ease: "none" }, 1.15)
            .from(q("[data-detail]"), { opacity: 0, duration: 0.25, ease: "none", stagger: 0.03 }, 1.35)
            .from(q("[data-lime]"), { x: 60, opacity: 0, duration: 0.7, ease: "expo.out" }, 1.3)
            .from(q("[data-arm]"), { opacity: 0, duration: 0.2, ease: "none" }, 1.3)
            .from(q("[data-hook='a']"), { x: SLIT.x * 130, y: SLIT.y * 130, opacity: 0, duration: 0.7, ease: "expo.out" }, 1.5)
            .from(q("[data-hook='b']"), { x: -SLIT.x * 130, y: -SLIT.y * 130, opacity: 0, duration: 0.7, ease: "expo.out" }, 1.5)
            .from(q("[data-book]"), { y: -40, opacity: 0, duration: 0.45, ease: "power2.in", stagger: 0.12 }, 1.2)
            .from(q("[data-steam]"), { opacity: 0, duration: 0.3 }, 1.7)

          // Idle: he blinks, looks down at the screen and up again. The coffee steams.
          const glance = gsap
            .timeline({ repeat: -1, repeatDelay: 2.4, defaults: { duration: 0.35, ease: "power2.inOut" } })
            .to(q("[data-glance]"), { y: 5, x: -2 }, 1)
            .to(q("[data-glance]"), { y: 0, x: 0 }, 3.2)
          const blink = gsap
            .timeline({ repeat: -1, repeatDelay: 2.3 })
            .to(q("[data-blink]"), { scaleY: 0.08, svgOrigin: "281 214", duration: 0.08, yoyo: true, repeat: 1 }, 1.2)
            .to(q("[data-blink]"), { scaleY: 0.08, svgOrigin: "281 214", duration: 0.07, yoyo: true, repeat: 1 }, 3.9)
            .to(q("[data-blink]"), { scaleY: 0.08, svgOrigin: "281 214", duration: 0.07, yoyo: true, repeat: 1 }, 4.1)
          const steam = gsap
            .timeline({ repeat: -1, repeatDelay: 0.2, defaults: { stagger: 0.3 } })
            .to(q("[data-steam]"), { y: -14, opacity: 0, duration: 1.3, ease: "sine.in" }, 0.3)
            .set(q("[data-steam]"), { y: 10 }, 1.95)
            .to(q("[data-steam]"), { y: 0, opacity: 1, duration: 1.1, ease: "sine.out" }, 2)

          const idle = gsap.timeline({ paused: true }).add(glance, 0).add(blink, 0).add(steam, 0)

          let visible = true
          let ready = false
          let action: gsap.core.Timeline | undefined
          let pop: gsap.core.Timeline | undefined

          const greet = safe(() => {
            if (ready && visible && !action?.isActive()) action = wave()
          })
          draw.eventCallback(
            "onComplete",
            safe(() => {
              ready = true
              idle.paused(!visible)
              greet()
            }),
          )

          const onTap = safe(() => {
            if (!ready) return
            greet()
            if (pop?.isActive()) return
            pop = gsap
              .timeline()
              .set(q("[data-spark]"), { autoAlpha: 1 }, 0.05)
              .fromTo(q("[data-spark]"), { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 0.18, ease: "power2.out" }, 0.05)
              .to(q("[data-spark]"), { drawSVG: "100% 100%", duration: 0.25, ease: "power2.in" }, 0.4)
              .set(q("[data-spark]"), { autoAlpha: 0 })
              .to(q("[data-hook='a']"), { x: SLIT.x * 60, y: SLIT.y * 60, duration: 0.25, ease: "power2.out" }, 0)
              .to(q("[data-hook='b']"), { x: -SLIT.x * 60, y: -SLIT.y * 60, duration: 0.25, ease: "power2.out" }, 0)
              .to(q("[data-hook]"), { x: 0, y: 0, duration: 0.6, ease: "expo.out" }, 0.3)
          })
          person.addEventListener("click", onTap)

          let onMove: ((e: PointerEvent) => void) | undefined
          if (fine) {
            const to = (target: string, prop: "x" | "y") =>
              gsap.quickTo(q(target), prop, { duration: 0.45, ease: "power3.out" })
            const eyeX = to("[data-look]", "x")
            const eyeY = to("[data-look]", "y")
            onMove = safe((e: PointerEvent) => {
              if (!visible || !ready) return
              const b = svg.getBoundingClientRect()
              const clamp = gsap.utils.clamp(-1, 1)
              eyeX(clamp((e.clientX - (b.left + b.width / 2)) / 320) * 7)
              eyeY(clamp((e.clientY - (b.top + b.height * 0.32)) / 320) * 4)
            })
            window.addEventListener("pointermove", onMove, { passive: true })
            person.addEventListener("pointerenter", greet)
          }

          const watcher = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            if (visible && !ready) draw.play()
            if (ready) idle.paused(!visible)
            action?.paused(!visible)
            pop?.paused(!visible)
          })
          watcher.observe(svg)

          return () => {
            watcher.disconnect()
            person.removeEventListener("click", onTap)
            person.removeEventListener("pointerenter", greet)
            if (onMove) window.removeEventListener("pointermove", onMove)
          }
        },
      )
    },
    { scope: root },
  )

  return (
    <svg
      ref={root}
      viewBox="-60 -4 692 658"
      preserveAspectRatio="xMidYMax meet"
      role="img"
      aria-label="Ink doodle of Dawood at his laptop, beside books named LangChain, Next.js, FastAPI and PostgreSQL"
      className={`pointer-events-none block touch-manipulation overflow-visible select-none ${className}`}
    >
      <DoodleArt />
    </svg>
  )
}
