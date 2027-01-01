import type { ComponentProps } from "react"

/**
 * `theme` re-points the theme colours inside the section, so `text-ink`, `bg-soft` and friends
 * are always right: light ink on coal, dark ink on lime, whatever theme the visitor picked.
 */
const tones = {
  page: { look: "bg-page", theme: undefined },
  soft: { look: "bg-soft", theme: undefined },
  coal: { look: "bg-coal-900", theme: "dark" },
  lime: { look: "bg-lime-400", theme: "light" },
} as const

/** Only one top corner is ever round, like a hook of the logo. */
const corners = {
  none: "",
  left: "-mt-hook rounded-tl-hook",
  right: "-mt-hook rounded-tr-hook",
} as const

type Props = ComponentProps<"section"> & {
  tone?: keyof typeof tones
  corner?: keyof typeof corners
  flush?: boolean
}

/**
 * Section shell. With a corner, the section slides up over the one before it,
 * so every section keeps at least one hook of space at the bottom. `flush` drops the vertical padding.
 */
export function Section({ tone = "page", corner = "none", flush = false, className = "", children, ...rest }: Props) {
  const pad = flush ? "" : "pt-24 pb-[calc(var(--spacing-hook)+6rem)] md:pt-36 md:pb-[calc(var(--spacing-hook)+8rem)]"
  return (
    <section
      data-theme={tones[tone].theme}
      className={`relative isolate text-ink ${tones[tone].look} ${corners[corner]} ${pad} ${className}`}
      {...rest}
    >
      {children}
    </section>
  )
}

/** Page gutters and maximum width. */
export function Container({ className = "", ...rest }: ComponentProps<"div">) {
  return <div className={`wrap ${className}`} {...rest} />
}
