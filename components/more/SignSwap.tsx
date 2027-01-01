"use client"

import { useRef } from "react"
import { PersonSimpleRun } from "@phosphor-icons/react/dist/ssr/PersonSimpleRun"
import { gsap, useGSAP, MOTION_OK, SLIT } from "@/lib/gsap"

/** Where the cut-out word sits in the sign, and how far it has been lifted along the slit. */
const SLOT = { x: 222, y: 285, w: 448, h: 150 }
const LIFT = { x: -SLIT.x * 250, y: -SLIT.y * 250 }

function Piece({ word, dark = false }: { word: string; dark?: boolean }) {
  return (
    <>
      <rect x={SLOT.x} y={SLOT.y} width={SLOT.w} height={SLOT.h} rx="6" className={dark ? "fill-coal-900" : "fill-white"} />
      <text
        x={SLOT.x + SLOT.w / 2}
        y={SLOT.y + 106}
        textAnchor="middle"
        className={`font-display text-[96px] font-medium tracking-[-0.03em] ${dark ? "fill-white" : "fill-coal-900"}`}
      >
        {word}
      </text>
    </>
  )
}

/** A sign with its word cut out and the translation locked into the same place. */
export function SignSwap({ className = "" }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 50%" } })
          .from("[data-old]", { x: -LIFT.x, y: -LIFT.y, duration: 1.1, ease: "power3.inOut" }, 0)
          .from("[data-new]", { x: SLIT.x * 260, y: SLIT.y * 260, duration: 1, ease: "expo.out" }, 0.7)
          .from("[data-new]", { opacity: 0, duration: 0.2, ease: "none" }, 0.7)
      })
    },
    { scope: root },
  )

  return (
    <svg
      ref={root}
      viewBox="40 62 752 448"
      role="img"
      aria-label="Drawing of a sign. The German word Ausgang has been lifted out and the English word Exit sits in its place."
      className={`overflow-visible ${className}`}
    >
      <rect x="350" y="460" width="44" height="900" className="fill-coal-900" />
      <path d="M46 250H694a6 6 0 0 1 6 6V414a56 56 0 0 1-56 56H46a6 6 0 0 1-6-6V256a6 6 0 0 1 6-6Z" className="fill-coal-900" />
      <PersonSimpleRun x={62} y={290} width={140} height={140} weight="bold" className="text-lime-400" aria-hidden="true" />
      {/* The hole, a hair smaller than the pieces so no edge shows around them. */}
      <rect x={SLOT.x + 1} y={SLOT.y + 1} width={SLOT.w - 2} height={SLOT.h - 2} rx="5" className="fill-lime-400" />
      <g data-new>
        <Piece word="Exit" />
      </g>
      <g transform={`translate(${LIFT.x} ${LIFT.y})`}>
        <g data-old>
          <Piece word="Ausgang" dark />
        </g>
      </g>
    </svg>
  )
}
