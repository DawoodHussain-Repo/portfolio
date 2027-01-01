"use client"

import { useRef, useState } from "react"
import { Brain } from "@phosphor-icons/react/dist/ssr/Brain"
import { Browser } from "@phosphor-icons/react/dist/ssr/Browser"
import { CloudArrowUp } from "@phosphor-icons/react/dist/ssr/CloudArrowUp"
import { Database } from "@phosphor-icons/react/dist/ssr/Database"
import { HardDrives } from "@phosphor-icons/react/dist/ssr/HardDrives"
import { Reveal } from "@/components/ui/Reveal"
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap"

/* Every tool and link below comes from public/Dawood-Hussain.pdf. */

const sources = [
  { id: "leadtrail", name: "LeadTrail", project: true },
  { id: "gater", name: "GATeR", project: true },
  { id: "docintel", name: "DocIntel", project: true },
  { id: "image", name: "Image translation", project: true },
  { id: "converso", name: "Converso", project: true },
  { id: "freelance", name: "Freelance work", project: false },
] as const

type SourceId = (typeof sources)[number]["id"]
type Tool = [name: string, usedIn?: SourceId[]]

const areas = [
  {
    id: "ai",
    name: "AI & ML",
    Icon: Brain,
    tools: [
      ["LangChain", ["leadtrail", "gater", "docintel"]],
      ["RAG pipelines", ["gater"]],
      ["Vector search", ["gater"]],
      ["Claude", ["leadtrail"]],
      ["Gemini API", ["image"]],
      ["Groq", ["docintel"]],
      ["Tesseract OCR", ["image"]],
      ["Voice AI (Vapi)", ["converso"]],
      ["LLM integration"],
      ["Agentic AI"],
      ["LangGraph"],
      ["TensorFlow"],
      ["PyTorch"],
    ] as Tool[],
  },
  {
    id: "frontend",
    name: "Frontend",
    Icon: Browser,
    tools: [
      ["Next.js", ["docintel", "converso", "freelance"]],
      ["React", ["freelance"]],
      ["TanStack Start", ["leadtrail"]],
      ["JavaScript"],
      ["TypeScript"],
      ["Tailwind CSS"],
    ] as Tool[],
  },
  {
    id: "backend",
    name: "Backend",
    Icon: HardDrives,
    tools: [
      ["FastAPI", ["leadtrail", "image"]],
      ["Python", ["gater"]],
      ["Node.js", ["freelance"]],
      ["Pillow", ["image"]],
      ["Clerk", ["converso"]],
      ["Express.js"],
      ["REST APIs"],
    ] as Tool[],
  },
  {
    id: "data",
    name: "Data",
    Icon: Database,
    tools: [
      ["LanceDB", ["gater"]],
      ["Kuzu", ["gater"]],
      ["Supabase", ["converso"]],
      ["MongoDB", ["freelance"]],
      ["PostgreSQL"],
      ["ChromaDB"],
    ] as Tool[],
  },
  {
    id: "infra",
    name: "Infra",
    Icon: CloudArrowUp,
    tools: [
      ["Vercel", ["leadtrail", "docintel"]],
      ["Fly.io", ["leadtrail"]],
      ["Sentry", ["converso"]],
      ["AWS (Cloud Practitioner)"],
      ["Docker"],
      ["Kubernetes"],
      ["GitHub Actions"],
      ["CI/CD"],
    ] as Tool[],
  },
]

type AreaId = (typeof areas)[number]["id"]

const allTools = areas.flatMap((a) => a.tools)
const countFor = (id: SourceId) => allTools.filter(([, used]) => used?.includes(id)).length
const namesFor = (used?: SourceId[]) =>
  used
    ? `used in ${sources
        .filter((s) => used.includes(s.id))
        .map((s) => s.name)
        .join(", ")}`
    : "listed skill, no project named"

export function StackCoverage() {
  const root = useRef<HTMLElement>(null)
  const [source, setSource] = useState<SourceId | null>("leadtrail")
  const picked = useRef(false)
  const current = sources.find((s) => s.id === source)

  // The tools a pick lights up give one small nudge. Colour does the rest, so the height never changes.
  useGSAP(
    () => {
      if (!picked.current) return
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from("[data-lit]", { scale: 0.86, duration: 0.4, ease: "back.out(2.5)", stagger: 0.03, clearProps: "transform" })
      })
    },
    { scope: root, dependencies: [source], revertOnUpdate: true },
  )

  return (
    <section
      ref={root}
      id="stack"
      aria-labelledby="stack-title"
      className="bg-page pt-20 pb-[calc(var(--spacing-hook)+3.5rem)] text-ink md:pt-24"
    >
      <div className="wrap">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
          <h2 id="stack-title" className="font-display text-title font-medium">
            What the stack covers
          </h2>
          <p className="mt-4 max-w-[44ch] text-muted lg:mt-0">
            <span className="[@media(scripting:none)]:hidden">Pick a project to light up what it used. </span>
            Outlined tools are listed on my CV without a project.
          </p>
        </div>

        <div
          role="group"
          aria-label="Highlight tools by project"
          className="mt-8 flex flex-wrap gap-2 [@media(scripting:none)]:hidden"
        >
          {sources.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={source === s.id}
              onClick={() => {
                picked.current = true
                setSource(source === s.id ? null : s.id)
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-l-edge rounded-r-dee border border-line px-4 text-sm font-medium transition-colors duration-200 ease-lock hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-page"
            >
              {s.name}
              <span className="tabular-nums">
                {countFor(s.id)}
                <span className="sr-only"> tools</span>
              </span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">
          {current ? `${countFor(current.id)} tools highlighted for ${current.name}` : "No project highlighted"}
        </p>

        <Reveal y={20} stagger={0.05} className="mt-8">
          {areas.map(({ id, name, Icon, tools }) => (
            <div
              key={id}
              data-reveal
              className="grid gap-3 border-t border-line py-4 md:grid-cols-[12rem_1fr] md:items-start md:gap-6"
            >
              <h3 className="flex items-center gap-3 font-display text-lead font-medium">
                <span className="grid size-9 place-items-center rounded-edge rounded-br-xl bg-lime-400 text-coal-900">
                  <Icon aria-hidden size={20} />
                </span>
                {name}
              </h3>
              <ul className="flex flex-wrap gap-1.5 md:gap-2">
                {tools.map(([tool, used]) => {
                  const lit = source !== null && !!used?.includes(source)
                  const look = lit
                    ? "border-lime-400 bg-lime-400 text-coal-900"
                    : used
                      ? `border-sunk bg-sunk ${source ? "text-muted" : ""}`
                      : `border-line ${source ? "text-muted" : ""}`
                  return (
                    <li
                      key={tool}
                      data-lit={lit || undefined}
                      title={namesFor(used)}
                      className={`rounded-l-edge rounded-r-dee border px-3 py-1 text-sm font-medium transition-colors duration-200 md:py-1.5 md:text-base ${look}`}
                    >
                      {tool}
                      <span className="sr-only font-normal [@media(scripting:none)]:not-sr-only">
                        , {namesFor(used)}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
