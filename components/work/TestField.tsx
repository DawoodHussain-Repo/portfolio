/** Test cases in the GATeR evaluation. 1,207 is 71 x 17, so a field 71 wide is a full rectangle. */
const TOTAL = 1207
const SIDE = 0.8

/**
 * One square per test case, filled from the bottom row up. Each row is a single dashed line
 * whose dashes are the squares, so a field is a few dozen paths and not 1,207 elements.
 * GSAP hook: [data-fill], bottom row first.
 */
export function TestField({ cols, solid, className = "" }: { cols: number; solid: number; className?: string }) {
  const rows = Math.ceil(TOTAL / cols)
  const fills: { y: number; count: number }[] = []
  let rest = ""

  for (let row = 0; row < rows; row++) {
    const y = rows - 1 - row
    const size = Math.min(cols, TOTAL - row * cols)
    const count = Math.min(size, Math.max(0, solid - row * cols))
    if (count) fills.push({ y, count })
    for (let x = count; x < size; x++) rest += `M${x}.06 ${y}.06h.68v.68h-.68z`
  }

  return (
    <svg
      viewBox={`0 0 ${cols - 1 + SIDE} ${rows - 1 + SIDE}`}
      role="img"
      aria-label={`${solid.toLocaleString("en-US")} of ${TOTAL.toLocaleString("en-US")} squares are solid`}
      className={`h-auto w-full overflow-visible fill-none stroke-ink ${className}`}
    >
      <path d={rest} strokeWidth={0.12} />
      {fills.map(({ y, count }) => (
        <path
          key={y}
          data-fill
          d={`M0 ${y + SIDE / 2}H${count}`}
          strokeWidth={SIDE}
          strokeDasharray={`${SIDE} ${1 - SIDE}`}
        />
      ))}
    </svg>
  )
}
