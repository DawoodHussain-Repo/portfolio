"use client"

import type { MouseEvent } from "react"
import { Moon } from "@phosphor-icons/react/dist/ssr/Moon"
import { Sun } from "@phosphor-icons/react/dist/ssr/Sun"
import { Rise } from "@/components/header/Roll"
import { MOTION_OK } from "@/lib/gsap"

/** The newest reveal. An older one that it cut short must not clean up after it. */
let running: ViewTransition | null = null

/** Flips the theme. Where it can, the new theme opens as a circle from the button. */
function switchTheme(button: HTMLElement) {
  const html = document.documentElement
  const next = html.dataset.theme === "dark" ? "light" : "dark"
  const apply = () => {
    html.dataset.theme = next
    try {
      localStorage.theme = next
    } catch {}
  }
  if (!document.startViewTransition || !window.matchMedia(MOTION_OK).matches) return apply()

  const box = button.getBoundingClientRect()
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

  // Turns off the browser's own cross-fade, see app/globals.css.
  html.dataset.themeSwitch = ""
  const transition = document.startViewTransition(apply)
  running = transition
  transition.ready
    .then(() => {
      html.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.65, 0, 0.25, 1)", pseudoElement: "::view-transition-new(root)" },
      )
    })
    .catch(() => {}) // skipped: the theme is applied all the same
  transition.finished.finally(() => {
    if (running === transition) delete html.dataset.themeSwitch
  })
}

// Both icons sit on the same spot and trade places: one turns out as the other turns in.
const icon =
  "absolute size-5 transition-[rotate,scale,opacity] duration-500 ease-lock motion-reduce:transition-none"

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={(e: MouseEvent<HTMLButtonElement>) => switchTheme(e.currentTarget)}
      aria-label="Switch between light and dark"
      className="group relative flex size-11 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-l-edge rounded-r-dee text-lime-400 transition-transform duration-200 ease-lock active:scale-90 motion-reduce:transform-none"
    >
      <Rise className="bg-coal-700" />
      <span
        aria-hidden="true"
        className="relative flex size-5 items-center justify-center transition-transform duration-300 ease-lock group-hover:rotate-[20deg] group-focus-visible:rotate-[20deg] motion-reduce:transform-none"
      >
        <Moon className={`${icon} dark:scale-0 dark:-rotate-90 dark:opacity-0`} />
        <Sun className={`${icon} scale-0 rotate-90 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100`} />
      </span>
    </button>
  )
}
