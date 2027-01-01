"use client"

import { useEffect } from "react"

/**
 * Glides to an anchor when a link is clicked, and only then. Smooth scrolling in CSS would also apply to
 * reloads, the back button and ScrollTrigger's own measuring, which leaves the page in the wrong place.
 * The browser still does the jump itself, so history and keyboard focus stay normal.
 */
export function SmoothAnchors() {
  useEffect(() => {
    const html = document.documentElement
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.('a[href^="#"]')) return
      if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return
      html.style.scrollBehavior = "smooth"
      // The scroll has started by then and keeps its behaviour.
      setTimeout(() => html.style.removeProperty("scroll-behavior"), 50)
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])
  return null
}
