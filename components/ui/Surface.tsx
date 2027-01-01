import type { ComponentProps, ElementType } from "react"

const looks = {
  /** White sheet (dark theme: page colour). Use on `soft`, `lime` or `coal`. */
  page: { look: "bg-page text-ink", theme: undefined },
  soft: { look: "bg-soft text-ink", theme: undefined },
  sunk: { look: "bg-sunk text-ink", theme: undefined },
  coal: { look: "bg-coal-900 text-ink", theme: "dark" },
  lime: { look: "bg-lime-400 text-ink", theme: "light" },
} as const

/** Which single corner takes the big radius. */
const hooks = {
  none: "rounded-edge",
  tl: "rounded-edge rounded-tl-card",
  tr: "rounded-edge rounded-tr-card",
  br: "rounded-edge rounded-br-card",
  bl: "rounded-edge rounded-bl-card",
} as const

type Props<T extends ElementType> = { as?: T; look?: keyof typeof looks; hook?: keyof typeof hooks } & Omit<
  ComponentProps<T>,
  "as" | "look" | "hook"
>

/** Flat panel. Add `shadow-lift` only when it floats over something. */
export function Surface<T extends ElementType = "div">({ as, look = "soft", hook = "br", className = "", ...rest }: Props<T>) {
  const Tag: ElementType = as ?? "div"
  return <Tag data-theme={looks[look].theme} className={`relative ${looks[look].look} ${hooks[hook]} ${className}`} {...rest} />
}
