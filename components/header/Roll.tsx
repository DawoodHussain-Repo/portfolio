import type { ReactNode } from "react"

const line =
  "flex items-center gap-2.5 transition-transform duration-300 ease-lock motion-reduce:transition-none"

/**
 * On hover or keyboard focus of the parent `group`, the label rolls up and a second copy,
 * coloured by `over`, takes its place.
 */
export function Roll({ over, children }: { over: string; children: ReactNode }) {
  return (
    <span className="relative block overflow-hidden">
      <span className={`${line} group-hover:-translate-y-full group-focus-visible:-translate-y-full`}>{children}</span>
      <span
        aria-hidden="true"
        className={`${line} absolute inset-0 translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 ${over}`}
      >
        {children}
      </span>
    </span>
  )
}

/** The D-shaped ground that rises behind a hovered or focused control. */
export function Rise({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute inset-0 translate-y-full rounded-[inherit] transition-transform duration-300 ease-lock group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none ${className}`}
    />
  )
}
