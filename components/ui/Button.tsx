import type { ComponentProps, ReactNode } from "react"

/**
 * D-shaped control, flat. Near-square on the left, round on the right.
 * lime  = the one main action in a view
 * solid = ink on page; flips by itself on coal and lime sections
 * quiet = outline
 */
const variants = {
  lime: "bg-lime-400 text-coal-900 hover:bg-lime-500",
  solid: "bg-ink text-page hover:bg-lime-400 hover:text-coal-900",
  quiet: "text-ink inset-ring-2 inset-ring-line hover:bg-ink hover:text-page hover:inset-ring-ink",
} as const

type Look = { variant?: keyof typeof variants; icon?: ReactNode; className?: string }

const look = ({ variant = "lime", className = "" }: Look) =>
  `group/btn inline-flex min-h-13 cursor-pointer items-center justify-between gap-5 rounded-l-edge rounded-r-dee py-3 pr-6 pl-5 font-display text-base font-medium whitespace-nowrap transition-colors duration-200 ${variants[variant]} ${className}`

const Icon = ({ children }: { children: ReactNode }) => (
  <span
    aria-hidden="true"
    className="transition-transform duration-300 ease-lock group-hover/btn:translate-x-1 motion-reduce:transform-none [&>svg]:size-5"
  >
    {children}
  </span>
)

/** Pass a Phosphor icon element as `icon`. External links get target and rel. */
export function ButtonLink({ variant, icon, className, children, href, ...rest }: ComponentProps<"a"> & Look) {
  const external = href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}
  return (
    <a href={href} className={look({ variant, className })} {...external} {...rest}>
      {children}
      {icon && <Icon>{icon}</Icon>}
    </a>
  )
}

export function Button({ variant, icon, className, children, type = "button", ...rest }: ComponentProps<"button"> & Look) {
  return (
    <button type={type} className={look({ variant, className })} {...rest}>
      {children}
      {icon && <Icon>{icon}</Icon>}
    </button>
  )
}
