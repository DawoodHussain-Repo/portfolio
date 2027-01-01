import { gsap, SLIT } from "@/lib/gsap"

/*
 * One timeline per drawing in scenes.tsx: the story once, then a quiet loop on `rest`.
 * The caller pauses the whole timeline when the drawing is off screen or not the picked one.
 * Only transforms, opacity and stroke dashes move.
 */

type Query = (selector: string) => Element[]
type Story = (q: Query, tl: gsap.core.Timeline) => void

/** The pivot of the dial needle in scenes.tsx. */
export const NEEDLE = "306 114"

const LOOP = { repeat: -1 } as const

const leadtrail: Story = (q, tl) => {
  const path = q("[data-scribble]")[0] as SVGPathElement
  tl.from(q("[data-letter]"), { y: 60, rotation: -10, transformOrigin: "50% 100%", opacity: 0, duration: 0.7, ease: "back.out(1.5)" }, 0)
    .from(q("[data-bolt] [data-ink]"), { drawSVG: 0, fillOpacity: 0, duration: 0.5, ease: "power2.inOut", stagger: 0.1 }, 0.3)
    .from(q("[data-dial]"), { y: 30, opacity: 0, duration: 0.5, ease: "power3.out" }, 0.55)
    .from(q("[data-needle]"), { rotation: -125, svgOrigin: NEEDLE, duration: 1.5, ease: "elastic.out(1, 0.45)" }, 0.8)
    .from(q("[data-reply]"), { y: 40, opacity: 0, duration: 0.5, ease: "power3.out" }, 1.1)
    .from(q("[data-pencil]"), { opacity: 0, duration: 0.2, ease: "none" }, 1.35)
    .from(path, { drawSVG: 0, duration: 1.4, ease: "sine.inOut" }, 1.5)
    .from(q("[data-pencil]"), { motionPath: { path, start: 1, end: 0 }, duration: 1.4, ease: "sine.inOut" }, 1.5)
  const loop = gsap.timeline({ ...LOOP, repeatDelay: 2.4 })
  loop
    .to(q("[data-needle]"), { rotation: -34, svgOrigin: NEEDLE, duration: 0.5, ease: "power2.inOut" }, 2)
    .to(q("[data-needle]"), { rotation: 0, svgOrigin: NEEDLE, duration: 1.2, ease: "elastic.out(1, 0.45)" }, 2.5)
  tl.add(loop, "+=0.2")
}

const gater: Story = (q, tl) => {
  const apart = 74
  tl.from(q("[data-half='a']"), { x: SLIT.x * apart, y: SLIT.y * apart * 0.5, rotation: -14, transformOrigin: "50% 50%", duration: 0.9, ease: "back.in(1.4)" }, 0.25)
    .from(q("[data-half='b']"), { x: -SLIT.x * apart, y: -SLIT.y * apart * 0.5, rotation: 12, transformOrigin: "50% 50%", duration: 0.9, ease: "back.in(1.4)" }, 0.25)
    .from(q("[data-plaster]"), { scale: 1.7, rotation: 20, transformOrigin: "50% 50%", opacity: 0, duration: 0.35, ease: "power3.in" }, 1.25)
    .to(q("[data-mug]"), { scaleY: 0.95, transformOrigin: "50% 100%", duration: 0.09, yoyo: true, repeat: 1, ease: "power1.out" }, 1.6)
    .from(q("[data-steam]"), { drawSVG: 0, duration: 0.9, ease: "power2.inOut", stagger: 0.12 }, 1.75)
    .from(q("[data-step]"), { y: 18, opacity: 0, duration: 0.5, ease: "power3.out", stagger: 0.14 }, 1.75)
  const loop = gsap.timeline(LOOP)
  loop
    .to(q("[data-steam]"), { drawSVG: "100% 100%", duration: 1.1, ease: "power1.in", stagger: 0.2 }, 0.8)
    .fromTo(q("[data-steam]"), { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 1.3, ease: "power1.out", stagger: 0.2, immediateRender: false }, 2.5)
  tl.add(loop)
}

const docintel: Story = (q, tl) => {
  const path = q("[data-lens-path]")[0] as SVGPathElement
  const read = 2.6
  tl.from(q("[data-page]"), { y: 50, rotation: 4, transformOrigin: "50% 100%", opacity: 0, duration: 0.7, ease: "back.out(1.4)" }, 0)
    .from(q("[data-lens]"), { opacity: 0, duration: 0.25, ease: "none" }, 0.4)
    .from(q("[data-lens]"), { motionPath: { path, start: 1, end: 0 }, duration: read, ease: "sine.inOut" }, 0.4)
    .from(q("[data-ink]"), { drawSVG: 0, duration: 0.7, ease: "power2.inOut" }, 0.5)
  ;[0.9, 1.65, 2.45].forEach((at, i) => {
    tl.from(q("[data-finding]")[i], { drawSVG: 0, duration: 0.4, ease: "power2.out" }, at).from(
      q("[data-flag]")[i],
      { x: -36, scaleX: 0.4, transformOrigin: "0% 50%", opacity: 0, duration: 0.5, ease: "back.out(1.8)" },
      at + 0.15,
    )
  })
  const loop = gsap.timeline({ ...LOOP, repeatDelay: 1.4, yoyo: true })
  loop.to(q("[data-lens]"), { motionPath: { path, start: 1, end: 0 }, duration: 5, ease: "sine.inOut" }, 1)
  tl.add(loop)
}

const translation: Story = (q, tl) => {
  const path = q("[data-swash]")[0] as SVGPathElement
  tl.from(q("[data-old]"), { x: 112, y: -124, rotation: 9, scale: 1.25, transformOrigin: "50% 50%", duration: 0.8, ease: "power3.inOut" }, 0.45)
    .from(q("[data-ink]"), { drawSVG: 0, duration: 1, ease: "power2.inOut" }, 0)
    .from(q("[data-brush]"), { opacity: 0, duration: 0.2, ease: "none" }, 0.95)
    .from(q("[data-swash]"), { drawSVG: 0, duration: 1.1, ease: "sine.inOut" }, 1.05)
    .from(q("[data-brush]"), { motionPath: { path, start: 1, end: 0 }, duration: 1.1, ease: "sine.inOut" }, 1.05)
    .from(q("[data-new]"), { y: 26, opacity: 0, duration: 0.6, ease: "back.out(2)" }, 1.85)
  tl.add(gsap.to(q("[data-sun]"), { rotation: 360, svgOrigin: "296 106", duration: 22, ease: "none", repeat: -1 }), 0.6)
}

const converso: Story = (q, tl) => {
  const you = q("[data-bar='you']")
  const ai = q("[data-bar='ai']")
  const quiet = "42% 58%"
  tl.from(q("[data-step]"), { y: 40, opacity: 0, duration: 0.6, ease: "back.out(1.5)" }, 0)
    .from(q("[data-bubble='you']"), { scale: 0.4, transformOrigin: "10% 100%", opacity: 0, duration: 0.6, ease: "back.out(1.6)" }, 0.15)
    .from(you, { drawSVG: "50% 50%", duration: 0.5, ease: "back.out(2)", stagger: 0.04 }, 0.4)
    .from(q("[data-bubble='ai']"), { scale: 0.4, transformOrigin: "90% 100%", opacity: 0, duration: 0.6, ease: "back.out(1.6)" }, 0.8)
    .from(ai, { drawSVG: "50% 50%", duration: 0.5, ease: "back.out(2)", stagger: 0.04 }, 1.05)
  // They take turns: one talks while the other listens.
  const loop = gsap.timeline(LOOP)
  const talk = (who: Element[], at: number) => {
    who.forEach((bar, i) => {
      const talking = gsap.timeline()
      for (let beat = 0; beat < 6; beat++) {
        const half = 14 + 36 * Math.abs(Math.sin(i * 1.7 + beat * 2.3))
        talking.to(bar, { drawSVG: `${50 - half}% ${50 + half}%`, duration: 0.3, ease: "sine.inOut" })
      }
      loop.add(talking.to(bar, { drawSVG: quiet, duration: 0.4, ease: "power2.out" }), at + i * 0.02)
    })
  }
  talk(you, 0)
  talk(ai, 2.1)
  tl.add(loop, "+=0.2")
}

const stories: Record<string, Story> = { leadtrail, gater, docintel, "image-translation": translation, converso }

export function playScene(svg: SVGSVGElement, vars: gsap.TimelineVars = {}) {
  const tl = gsap.timeline(vars)
  stories[svg.dataset.scene!](gsap.utils.selector(svg), tl)
  return tl
}
