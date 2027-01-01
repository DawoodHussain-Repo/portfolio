"use client"

import { useRef } from "react"
import { ArrowUp } from "@phosphor-icons/react/dist/ssr/ArrowUp"
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple"
import { FileText } from "@phosphor-icons/react/dist/ssr/FileText"
import { GithubLogo } from "@phosphor-icons/react/dist/ssr/GithubLogo"
import { LinkedinLogo } from "@phosphor-icons/react/dist/ssr/LinkedinLogo"
import { Phone } from "@phosphor-icons/react/dist/ssr/Phone"
import { XLogo } from "@phosphor-icons/react/dist/ssr/XLogo"
import { MarkPoster } from "@/components/brand/Mark"
import { Wordmark } from "@/components/brand/Wordmark"
import { ButtonLink } from "@/components/ui/Button"
import { Heading } from "@/components/ui/Heading"
import { gsap, useGSAP, MOTION_OK, SLIT } from "@/lib/gsap"
import { site } from "@/lib/site"

const elsewhere = [
  { label: "GitHub", href: site.github, icon: GithubLogo },
  { label: "LinkedIn", href: site.linkedin, icon: LinkedinLogo },
  { label: "X", href: site.x, icon: XLogo },
  { label: "CV, PDF", href: site.cv, icon: FileText },
]

export function Footer() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        // The two hooks slide together along the slit and lock while the name rises beside them.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: "[data-lockup]",
              start: "top bottom",
              end: () => `+=${root.current!.querySelector<HTMLElement>("[data-lockup]")!.offsetHeight * 0.95}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .from("[data-hook='a']", { x: SLIT.x * 190, y: SLIT.y * 190, duration: 1, ease: "power2.out" }, 0)
          .from("[data-hook='b']", { x: -SLIT.x * 190, y: -SLIT.y * 190, duration: 1, ease: "power2.out" }, 0)
          .from("[data-letter='0']", { y: 130, duration: 0.6, stagger: 0.07, ease: "power2.out" }, 0.1)
          .from("[data-letter='1']", { y: 142, duration: 0.6, stagger: 0.06, ease: "power2.out" }, 0.2)
      })
    },
    { scope: root },
  )

  return (
    <footer
      ref={root}
      id="contact"
      data-theme="dark"
      className="relative isolate -mt-hook flex min-h-svh flex-col justify-between gap-14 overflow-x-clip rounded-tr-hook bg-coal-900 pt-24 pb-4 text-ink md:pt-36"
    >
      <div className="wrap grid gap-9 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <Heading className="max-w-[14ch]">Tell me what you need built</Heading>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <ButtonLink href={`mailto:${site.email}`} icon={<EnvelopeSimple />}>
              {site.email}
            </ButtonLink>
            <a
              href={site.phoneHref}
              className="flex min-h-11 items-center gap-2.5 text-lead transition-colors hover:text-lime-400"
            >
              <Phone className="size-5 text-lime-400" aria-hidden="true" />
              {site.phone}
            </a>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-3 lg:w-104">
          {elsewhere.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <ButtonLink href={href} variant="quiet" target="_blank" rel="noopener noreferrer" className="w-full" icon={<Icon />}>
                {label}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap">
        {/* Same proportions as public/logo.svg. Stacks on phones so the name fills the width. */}
        <div data-lockup className="flex flex-col gap-7 md:max-w-[max(40rem,calc(220svh-35rem))] md:flex-row md:items-stretch md:gap-[5.5%]">
          <MarkPoster a="fill-lime-400" className="w-[26%] md:w-[23.7%]" />
          <Wordmark id="footer-name" className="w-full md:w-[70.8%]" />
        </div>
        <p className="sr-only">{site.name}</p>

        <div className="mt-8 flex items-center justify-between gap-6 text-muted">
          <p>{site.city}</p>
          <a href="#top" className="flex min-h-11 items-center gap-2 transition-colors hover:text-lime-400">
            Back to top
            <ArrowUp className="size-5 text-lime-400" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
