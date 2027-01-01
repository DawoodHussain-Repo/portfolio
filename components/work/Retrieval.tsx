"use client"

import { useRef } from "react"
import { Surface } from "@/components/ui/Surface"
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap"

/** A walk from node to node: the lime route is the one taken. */
function Graph() {
  return (
    <svg viewBox="0 0 300 120" aria-hidden="true" className="h-auto w-full max-w-72 overflow-visible">
      <path d="M14 96L78 34L150 84L222 22M78 34L150 14L222 22M150 84L214 106M78 34L92 106L150 84" strokeWidth="4" className="fill-none stroke-coal-600" />
      <path data-route d="M14 96L78 34L150 84L222 22L286 62" strokeWidth="6" strokeLinejoin="round" className="fill-none stroke-lime-400" />
      {[[150, 14], [92, 106], [214, 106]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="9" className="fill-coal-600" />
      ))}
      {[[14, 96], [78, 34], [150, 84], [222, 22], [286, 62]].map(([x, y]) => (
        <circle key={x} data-stop cx={x} cy={y} r="12" className="fill-lime-400" />
      ))}
      <circle data-walker r="6" transform="translate(286 62)" className="fill-coal-900" />
    </svg>
  )
}

const NEAR = [[146, 34], [206, 44], [152, 92], [200, 88]]

/** Points in space: the lime ones are closest to the white one. */
function Vectors() {
  const far = [[16, 24], [52, 92], [70, 40], [104, 12], [96, 110], [252, 16], [284, 50], [262, 104], [222, 112], [20, 62]]
  return (
    <svg viewBox="0 0 300 120" aria-hidden="true" className="h-auto w-full max-w-72 overflow-visible">
      {NEAR.map(([x, y]) => (
        <path key={x} data-link d={`M176 64L${x} ${y}`} strokeWidth="4" className="stroke-lime-400" />
      ))}
      {far.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="9" className="fill-coal-600" />
      ))}
      {NEAR.map(([x, y]) => (
        <circle key={x} data-near cx={x} cy={y} r="11" className="fill-lime-400" />
      ))}
      <circle data-ring cx="176" cy="64" r="58" strokeWidth="3" className="fill-none stroke-white opacity-0" />
      <circle cx="176" cy="64" r="13" className="fill-white" />
    </svg>
  )
}

/**
 * Two panels that meet along the logo's slit. On desktop both are 22rem tall, and their facing edges
 * are cut at the slit's angle: 22rem x 0.464 / 0.886 = 11.52rem across. Sliding them along SLIT keeps the gap even.
 * GSAP hooks: [data-panel="a"|"b"].
 */
export function Retrieval() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root)
        const route = q("[data-route]")[0] as unknown as SVGPathElement
        // Repeats while on screen: a walk along the graph, and a search that spreads out from one point.
        const walk = gsap
          .timeline({ repeat: -1, repeatDelay: 1.6 })
          .from(route, { drawSVG: 0, duration: 2, ease: "none" }, 0)
          .from(q("[data-walker]"), { motionPath: { path: route, start: 1, end: 0 }, duration: 2, ease: "none" }, 0)
          .from(
            q("[data-stop]"),
            { scale: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2.5)", stagger: 0.48 },
            0,
          )
        const search = gsap
          .timeline({ repeat: -1, repeatDelay: 1.8 })
          .fromTo(
            q("[data-ring]"),
            { scale: 0.2, opacity: 0.9, transformOrigin: "50% 50%" },
            { scale: 1, opacity: 0, duration: 1.1, ease: "power2.out", repeat: 1 },
            0,
          )
          .from(q("[data-link]"), { drawSVG: 0, duration: 0.4, ease: "power2.out", stagger: 0.12 }, 0.9)
          .from(
            q("[data-near]"),
            { scale: 0.5, transformOrigin: "50% 50%", duration: 0.45, ease: "back.out(3)", stagger: 0.12 },
            1.1,
          )
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top 75%",
              end: "bottom top",
              toggleActions: "play pause resume pause",
            },
          })
          .add(walk, 0)
          .add(search, 0.4)
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="grid gap-3 lg:flex lg:gap-0">
      <div data-panel="a" className="lg:flex-1">
        <Surface
          look="coal"
          hook="none"
          className="flex flex-col justify-between gap-10 rounded-bl-hook p-6 pb-10 pl-8 sm:p-10 lg:h-88 lg:pr-48 lg:[clip-path:polygon(0_0,100%_0,calc(100%-11.52rem)_100%,0_100%)]"
        >
          <h3 className="max-w-[16em] font-display text-heading font-medium">Kuzu walks a knowledge graph of the code</h3>
          <div className="pl-6 lg:pl-10">
            <Graph />
          </div>
        </Surface>
      </div>
      <div data-panel="b" className="lg:-ml-[10.6rem] lg:flex-1">
        <Surface
          look="coal"
          hook="none"
          className="flex flex-col justify-between gap-10 rounded-tr-hook p-6 sm:p-10 lg:h-88 lg:items-end lg:pl-48 lg:[clip-path:polygon(11.52rem_0,100%_0,100%_100%,0_100%)]"
        >
          <div className="w-full max-w-72 pr-6 lg:pr-10">
            <Vectors />
          </div>
          <h3 className="max-w-[16em] font-display text-heading font-medium lg:w-full lg:max-w-none">
            LanceDB searches by vector
          </h3>
        </Surface>
      </div>
    </div>
  )
}
