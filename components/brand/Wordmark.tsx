import { GLYPHS, LETTERS, WORDMARK } from "@/lib/brand"

/**
 * Dawood's own lettering. Colour comes from `text-*`.
 * Pass an `id` for the animated version: each line is clipped and letters carry [data-letter="0"|"1"].
 */
export function Wordmark({ id, className = "" }: { id?: string; className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${WORDMARK.width} ${WORDMARK.height}`}
      className={`overflow-visible ${className}`}
      fill="currentColor"
      aria-hidden="true"
    >
      {id && (
        <defs>
          <clipPath id={`${id}-0`}>
            <rect x="-10" y="-10" width="660" height="126" />
          </clipPath>
          <clipPath id={`${id}-1`}>
            <rect x="-10" y="116" width="660" height="146" />
          </clipPath>
        </defs>
      )}
      {[0, 1].map((line) => (
        <g key={line} clipPath={id && `url(#${id}-${line})`}>
          {LETTERS.filter((l) => l.line === line).map((l, i) => (
            <g key={i} transform={`translate(${l.x} ${l.y})`}>
              <path data-letter={line} d={GLYPHS[l.glyph]} />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}
