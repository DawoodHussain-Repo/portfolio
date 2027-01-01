"use client"

import gsap from "gsap"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import { MotionPathPlugin } from "gsap/MotionPathPlugin"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin)

/*
 * Do not use `once: true`. When the page loads part way down, such a trigger removes itself while
 * ScrollTrigger is still measuring the list, and the refresh throws. Without it, the default
 * toggleActions play an entrance a single time anyway.
 */

/** Every animation lives inside gsap.matchMedia().add() with one of these. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)"
export const MOTION_OK_DESKTOP = `${MOTION_OK} and (min-width: 1024px) and (min-height: 640px)`
export const MOTION_OK_POINTER = `${MOTION_OK} and (hover: hover) and (pointer: fine)`

/** The slit in the logo. Move A by +SLIT and B by -SLIT (times a factor) to slide the two hooks apart. */
export const SLIT = { x: -0.464, y: 0.886 } as const

export { gsap, ScrollTrigger, SplitText, useGSAP }
