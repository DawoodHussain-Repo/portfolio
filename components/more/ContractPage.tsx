"use client"

import { useRef } from "react"
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap"

/** Line lengths in percent. A flagged passage without lines is a gap where a clause should be. */
const passages: { lines: number[]; flag?: string }[] = [
  { lines: [100, 94, 97, 62] },
  { lines: [100, 96, 46], flag: "Dangerous clause" },
  { lines: [97, 100, 40] },
  { lines: [], flag: "Missing protection" },
  { lines: [100, 92, 58] },
  { lines: [97, 44], flag: "Vague wording" },
  { lines: [100, 95, 98, 71] },
]

const Lines = ({ widths, className }: { widths: number[]; className: string }) =>
  widths.map((w, i) => <span key={i} style={{ width: `${w}%` }} className={`block h-2 rounded-[2px] ${className}`} />)

/** A contract page drawn with bars. A reading glass goes over it once and marks three passages. */
export function ContractPage({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const page = root.current!
        const flags = gsap.utils.toArray<HTMLElement>("[data-flag]", page)
        const lens = page.querySelector<HTMLElement>("[data-lens]")!
        const home = lens.offsetParent as HTMLElement
        const read = 2.4
        // The glass lives beside the missing clause. It reads from the top to the last flag, then goes back there.
        const top = -home.offsetTop
        const last = flags[flags.length - 1].offsetTop - home.offsetTop
        const tl = gsap
          .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: page, start: "top 65%" } })
          .from(lens, { opacity: 0, duration: 0.25, ease: "none" }, 0)
          .fromTo(lens, { y: top }, { y: last, duration: read, ease: "none" }, 0)
          .to(lens, { y: 0, duration: 0.9, ease: "power3.inOut" }, read + 0.35)
          .fromTo("[data-sway]", { x: 0 }, { x: () => page.offsetWidth * 0.5, duration: read / 4, ease: "sine.inOut", yoyo: true, repeat: 3 }, 0)
        // Each passage is marked as the glass passes it.
        flags.forEach((el) => {
          const at = (read * (el.offsetTop + el.offsetHeight * 0.4)) / (last + home.offsetTop + el.offsetHeight)
          tl.from(el.querySelector("[data-slab]"), { scaleX: 0, duration: 0.5 }, at).from(
            el.querySelector("[data-tag]"),
            { scale: 0.4, transformOrigin: "100% 100%", opacity: 0, duration: 0.45, ease: "back.out(2)" },
            at + 0.2,
          )
        })
      })
    },
    { scope: root },
  )

  return (
    <div
      ref={root}
      role="img"
      aria-label="Drawing of a contract page with three marked passages: a dangerous clause, a missing protection and vague wording."
      className={`relative overflow-hidden rounded-edge bg-page p-6 sm:p-10 ${className}`}
    >
      <span className="block h-4 w-2/5 rounded-[2px] bg-ink" />
      <div className="mt-8 space-y-7">
        {passages.map(({ lines, flag }, i) =>
          flag ? (
            <div key={i} data-flag className={`relative -mx-3 min-h-16 px-3 pt-4 pb-6 ${lines.length ? "" : "z-10"}`}>
              <div className="space-y-2.5">
                <Lines widths={lines} className="bg-line" />
              </div>
              <div data-slab className="absolute inset-0 origin-left space-y-2.5 bg-lime-400 px-3 pt-4 pb-6">
                <Lines widths={lines} className="bg-coal-900" />
              </div>
              <span
                data-tag
                className="absolute right-0 bottom-0 rounded-tl-edge bg-coal-900 px-3 py-1.5 text-sm font-medium text-white"
              >
                {flag}
              </span>
              {lines.length === 0 && (
                <span data-lens className="absolute top-1/2 left-[7%] -mt-9 block sm:-mt-12">
                  <svg data-sway viewBox="-40 -40 100 100" fill="none" strokeLinecap="round" className="size-20 sm:size-28">
                    <path className="stroke-ink" strokeWidth="12" d="M27 27L54 54" />
                    <circle r="34" className="fill-lime-200/50 stroke-ink" strokeWidth="7" />
                    <path className="stroke-white" strokeWidth="5" d="M-20 -8C-16 -18 -8 -22 2 -22" />
                  </svg>
                </span>
              )}
            </div>
          ) : (
            // The first and last paragraph only fill the taller desktop page.
            <div key={i} className={`space-y-2.5 ${i % (passages.length - 1) ? "" : "max-lg:hidden"}`}>
              <Lines widths={lines} className="bg-line" />
            </div>
          ),
        )}
      </div>
    </div>
  )
}
