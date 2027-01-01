"use client"

import { useEffect, useRef, useState } from "react"
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple"
import { FileText } from "@phosphor-icons/react/dist/ssr/FileText"
import { List } from "@phosphor-icons/react/dist/ssr/List"
import { X } from "@phosphor-icons/react/dist/ssr/X"
import { Mark } from "@/components/brand/Mark"
import { Wordmark } from "@/components/brand/Wordmark"
import { Rise, Roll } from "@/components/header/Roll"
import { ThemeToggle } from "@/components/header/ThemeToggle"
import { ButtonLink } from "@/components/ui/Button"
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap"
import { site } from "@/lib/site"

/** `covers` lists the section ids that light up each link. */
const links = [
  { id: "work", label: "Work", covers: ["work", "leadtrail", "gater", "more-work"] },
  { id: "experience", label: "Experience", covers: ["experience", "stack"] },
  { id: "about", label: "About", covers: ["about"] },
  { id: "contact", label: "Contact", covers: ["contact"] },
]

// Two tabs hang from the top corners, each with one round corner, like the two hooks of the logo.
const tab =
  "pointer-events-auto bg-coal-800"

// D-shaped hit area shared by the controls in the tabs. `group` drives Roll and Rise.
const control =
  "group relative flex h-11 items-center overflow-hidden rounded-l-edge rounded-r-dee transition-transform duration-200 ease-lock active:scale-95 motion-reduce:transform-none"

export function Header() {
  const root = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const slab = useRef<HTMLSpanElement>(null)
  const menuTl = useRef<gsap.core.Timeline | null>(null)
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const owner = new Map(links.flatMap((l) => l.covers.map((c) => [c, l.id] as const)))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(owner.get(e.target.id) ?? null)
      },
      { rootMargin: "-45% 0px -54% 0px" },
    )
    for (const id of ["top", ...owner.keys()]) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    const desktop = window.matchMedia("(min-width: 1024px)")
    const onDesktop = () => desktop.matches && dialog.current?.close()
    desktop.addEventListener("change", onDesktop)
    return () => {
      io.disconnect()
      desktop.removeEventListener("change", onDesktop)
    }
  }, [])

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // Past the hero, the lettering tucks under the edge and only the mark stays.
      mm.add(MOTION_OK, () => {
        const shift = () => root.current!.querySelector<HTMLElement>("[data-name]")!.offsetWidth + 12
        gsap
          .timeline({
            defaults: { duration: 0.5, ease: "power3.inOut" },
            scrollTrigger: {
              trigger: document.documentElement,
              start: 240,
              end: "max",
              toggleActions: "play none none reverse",
              invalidateOnRefresh: true,
            },
          })
          .to("[data-logo-tab]", { x: () => -shift() }, 0)
          .to("[data-logo-mark]", { x: () => shift() }, 0)
          .to("[data-name]", { opacity: 0, duration: 0.25 }, 0)
      })
    },
    { scope: root },
  )

  // The lime slab slides to whichever section is on screen.
  useGSAP(
    () => {
      const link = active && root.current?.querySelector<HTMLElement>(`[data-link="${active}"]`)
      if (!link) {
        gsap.to(slab.current, { opacity: 0, duration: 0.2 })
        return
      }
      const el = slab.current!
      const calm = !window.matchMedia(MOTION_OK).matches || gsap.getProperty(el, "opacity") === 0
      // Take the new width at once and scale from the old one, so only transforms move.
      const from = el.offsetWidth * Number(gsap.getProperty(el, "scaleX"))
      gsap.set(el, { width: link.offsetWidth, scaleX: from / link.offsetWidth, transformOrigin: "0 50%" })
      gsap.to(el, { x: link.offsetLeft, scaleX: 1, duration: calm ? 0 : 0.5, ease: "expo.out" })
      gsap.to(el, { opacity: 1, duration: 0.2 })
    },
    { dependencies: [active], scope: root },
  )

  const openMenu = contextSafe(() => {
    const el = dialog.current!
    el.showModal()
    menuTl.current?.kill()
    menuTl.current = null
    if (!window.matchMedia(MOTION_OK).matches) return
    menuTl.current = gsap
      .timeline({ defaults: { ease: "expo.out", duration: 0.8 } })
      .fromTo("[data-menu-top]", { yPercent: -100 }, { yPercent: 0 }, 0)
      .fromTo("[data-menu-base]", { yPercent: 100 }, { yPercent: 0 }, 0)
      .fromTo("[data-menu-link]", { yPercent: 110 }, { yPercent: 0, stagger: 0.06 }, 0.2)
  })

  const closeMenu = contextSafe(() => {
    const el = dialog.current!
    const tl = menuTl.current
    if (!tl) return el.close()
    tl.timeScale(2).eventCallback("onReverseComplete", () => el.close())
    tl.reverse()
  })

  return (
    <header
      ref={root}
      data-theme="dark"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between text-ink"
    >
      <a
        href="#main"
        className="pointer-events-auto absolute top-2 left-1/2 z-10 -translate-x-1/2 -translate-y-[200%] bg-lime-400 px-5 py-3 font-medium text-coal-900 focus:translate-y-0"
      >
        Skip to content
      </a>

      <a
        href="#top"
        data-logo-tab
        className={`${tab} flex h-16 items-center gap-3 rounded-br-[2rem] pr-7 pl-5 sm:pl-8 md:h-20 md:rounded-br-[2.5rem] md:pr-9 lg:pl-12`}
      >
        <span data-logo-mark className="block shrink-0">
          <Mark className="h-9 w-auto text-lime-400 md:h-11" />
        </span>
        <span data-name className="block shrink-0">
          <Wordmark className="h-8.5 w-auto md:h-10.5" />
        </span>
        <span className="sr-only">{site.name}, back to top</span>
      </a>

      <nav
        aria-label="Main"
        className={`${tab} hidden h-20 items-center gap-3 rounded-bl-[2.5rem] pr-12 pl-9 whitespace-nowrap lg:flex`}
      >
        <div className="relative flex">
          <span
            ref={slab}
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-10 rounded-l-edge rounded-r-dee bg-lime-400 opacity-0"
          />
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              data-link={l.id}
              aria-current={active === l.id ? "true" : undefined}
              className={`${control} px-4 aria-[current]:text-coal-900`}
            >
              <Rise className="bg-coal-700 group-aria-[current]:hidden" />
              <Roll over="text-lime-400 group-aria-[current]:text-coal-900">{l.label}</Roll>
            </a>
          ))}
        </div>
        <a href={site.cv} target="_blank" rel="noopener noreferrer" className={`${control} px-4`}>
          <Rise className="bg-lime-400" />
          <Roll over="text-coal-900">
            <FileText className="size-5 text-lime-400 [[aria-hidden]_&]:text-current" aria-hidden="true" />
            Read CV
          </Roll>
        </a>
        <ThemeToggle />
      </nav>

      <div className={`${tab} flex h-16 items-center gap-1 rounded-bl-[2rem] pr-3 pl-4 sm:gap-2 sm:pr-8 sm:pl-5 md:h-20 md:rounded-bl-[2.5rem] lg:hidden`}>
        <ThemeToggle />
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={openMenu}
          className={`${control} cursor-pointer px-3 font-medium`}
        >
          <Rise className="bg-coal-700" />
          <Roll over="text-lime-400">
            {/* The smallest phones have no room for the word next to the name. */}
            <span className="max-[24.5rem]:sr-only">Menu</span>
            <List className="size-6 text-lime-400" aria-hidden="true" />
          </Roll>
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onCancel={(e) => {
          e.preventDefault()
          closeMenu()
        }}
        className="pointer-events-auto m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent text-coal-900 backdrop:bg-coal-900/60"
      >
        <div className="flex h-full flex-col">
          <div
            data-menu-top
            className="flex min-h-0 grow flex-col overflow-y-auto bg-lime-400 pb-24"
          >
            <button
              type="button"
              onClick={closeMenu}
              className="group flex h-16 shrink-0 cursor-pointer items-center gap-2.5 self-end px-5 font-medium sm:px-8"
            >
              Close
              <X
                className="size-6 transition-transform duration-300 ease-lock group-hover:rotate-90 group-focus-visible:rotate-90 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </button>
            <nav aria-label="Menu" className="my-auto flex flex-col px-5 sm:px-8">
              {links.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => dialog.current?.close()}
                  className="block overflow-hidden py-1 font-display text-[clamp(2.75rem,14vw,4.5rem)] leading-[1.1] font-medium tracking-tight"
                >
                  <span data-menu-link className="block">
                    {l.label}
                  </span>
                </a>
              ))}
            </nav>
          </div>
          <div
            data-menu-base
            className="relative -mt-16 flex shrink-0 flex-wrap gap-3 rounded-tr-hook bg-coal-900 px-5 pt-10 pb-8 text-ink sm:px-8"
          >
            <ButtonLink href={`mailto:${site.email}`} icon={<EnvelopeSimple />}>
              Email me
            </ButtonLink>
            <ButtonLink href={site.cv} target="_blank" variant="quiet" icon={<FileText />}>
              Read CV
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </header>
  )
}
