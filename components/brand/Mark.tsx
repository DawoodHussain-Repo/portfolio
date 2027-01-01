import { HOOK_A, HOOK_A_UNDER, HOOK_B, MARK } from "@/lib/brand"

/** The logo mark, one flat colour from `text-*`. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${MARK.width} ${MARK.height}`} className={className} fill="currentColor" aria-hidden="true">
      <path d={HOOK_A} />
      <path d={HOOK_B} />
    </svg>
  )
}

/**
 * The mark at poster size, flat, each hook in its own colour.
 * GSAP hooks: [data-hook="a"|"b"] for scroll, [data-hook-in="a"|"b"] for entrances.
 */
export function MarkPoster({
  className = "",
  a = "fill-ink",
  b = "fill-lime-400",
}: {
  className?: string
  a?: string
  b?: string
}) {
  return (
    <svg
      viewBox={`0 0 ${MARK.width} ${MARK.height}`}
      className={`overflow-visible ${className}`}
      aria-hidden="true"
      data-mark
    >
      <g data-hook="a">
        <path data-hook-in="a" d={HOOK_A_UNDER} className={a} />
      </g>
      <g data-hook="b">
        <path data-hook-in="b" d={HOOK_B} className={b} />
      </g>
    </svg>
  )
}
