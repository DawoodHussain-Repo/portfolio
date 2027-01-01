import type { ReactNode } from "react"

/*
 * One ink drawing per project, in the same hand as the doodle in the hero. Always on lime, so the colours are fixed.
 * The markup is the finished picture. sceneMotion.ts tells each story through the data attributes.
 *
 * data-ink  strokes that draw on      data-step  parts that settle in
 */

const INK = "stroke-coal-900"
const PAPER = `fill-white ${INK}`
const WORD = "stroke-none font-display font-semibold"
const SMALL = "fill-coal-900 stroke-none text-[16px] font-medium"

/** Drawn with its tip at 0,0, so a motion path can move the tip along a line. */
function Pencil() {
  return (
    <>
      <path className={`fill-white ${INK}`} strokeWidth="4.5" d="M0 0L7 -23L21 -14Z" />
      <path className={`fill-coal-900 ${INK}`} strokeWidth="4.5" d="M7 -23L49 -87L63 -78L21 -14Z" />
      <path className={`fill-lime-400 ${INK}`} strokeWidth="4.5" d="M49 -87L55 -96C59 -102 73 -93 69 -87L63 -78Z" />
      <path className="fill-coal-900 stroke-none" d="M0 0L2.6 -8.5L7.7 -5.2Z" />
    </>
  )
}

const SCRIBBLE = "M264 262C270 250 277 251 274 262C272 271 283 264 288 256C292 249 297 254 293 262C290 270 303 263 308 257C315 249 319 255 315 262C312 269 324 266 331 258C336 252 341 257 338 262"

/** Turns around 306,114: see NEEDLE in sceneMotion.ts. */
function Dial() {
  return (
    <>
      <path className={PAPER} d="M234 118C234 30 378 30 378 118C378 124 234 124 234 118Z" />
      <path className={INK} strokeWidth="4" d="M250 106L260 103M264 78L272 85M306 60V71M348 78L340 85M362 106L352 103" />
      <g data-needle>
        <path className={INK} strokeWidth="7" d="M306 114L338 80" />
      </g>
      <circle cx="306" cy="114" r="8" className="fill-coal-900" />
    </>
  )
}

const Spot = ({ viewBox, className = "", children }: { viewBox: string; className?: string; children: ReactNode }) => (
  <svg viewBox={viewBox} aria-hidden="true" fill="none" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" className={`overflow-visible ${className}`}>
    {children}
  </svg>
)

/** The same pencil and dial on their own, for the LeadTrail section. */
export const PencilSpot = ({ className }: { className?: string }) => (
  <Spot viewBox="-3 -103 76 106" className={className}>
    <Pencil />
  </Spot>
)
export const DialSpot = ({ className }: { className?: string }) => (
  <Spot viewBox="230 48 152 78" className={className}>
    <Dial />
  </Spot>
)

/** A request arrives, the dial scores it, a pencil drafts the answer. */
function LeadTrailScene() {
  return (
    <>
      <g data-letter>
        <g transform="rotate(-5 120 170)">
          <path className={PAPER} d="M28 42C88 38 152 38 212 42C215 120 214 210 211 296C150 300 88 300 29 296C26 210 25 120 28 42Z" />
          <text x="48" y="80" className={`${WORD} fill-coal-900 text-[22px]`}>
            500 pcs
          </text>
          <text x="48" y="104" className={SMALL}>
            Hex bolts, M12 x 60
          </text>
          {/* The bolt */}
          <g data-bolt>
            <path data-ink className="fill-lime-400 stroke-coal-900" d="M70 148L92 134H148L170 148V176H70Z" />
            <path data-ink className={INK} d="M98 148V176M142 148V176" strokeWidth="4" />
            <path data-ink className="fill-white stroke-coal-900" d="M97 176H143V262C143 270 97 270 97 262Z" />
            <path data-ink className={INK} strokeWidth="4" d="M97 212L143 203M97 226L143 217M97 240L143 231M97 254L143 245" />
          </g>
        </g>
      </g>

      <g data-dial>
        <Dial />
        <text x="306" y="148" textAnchor="middle" className={SMALL}>
          Lead score
        </text>
      </g>

      <g data-reply>
        <path className={PAPER} d="M240 184C286 180 334 181 380 185C383 224 382 262 379 300C332 304 286 303 241 299C238 260 238 222 240 184Z" />
        <text x="258" y="216" className={`${WORD} fill-coal-900 text-[17px]`}>
          Draft reply
        </text>
        <path data-scribble className={INK} strokeWidth="4" d={SCRIBBLE} />
      </g>
      <g data-pencil transform="translate(338 262)">
        <Pencil />
      </g>
    </>
  )
}

/** A broken Java mug slides back together along the logo's slit and gets a plaster. */
function GaterScene() {
  return (
    <>
      <path data-steam className={INK} d="M82 106C68 86 98 72 84 50" />
      <path data-steam className={INK} d="M122 100C108 80 138 64 124 40" />
      <path data-steam className={INK} d="M162 106C148 86 178 72 164 50" />
      <g data-mug>
        <g data-half="a">
          <path className={PAPER} d="M34 134C72 130 110 129 150 131L134 164L146 186L112 220L122 244L96 306C70 308 46 300 43 278Z" />
        </g>
        <g data-half="b">
          <path className={INK} strokeWidth="6" d="M208 166C258 152 258 244 203 240" />
          <path className={PAPER} d="M150 131C172 131 192 132 212 134L203 278C200 300 176 308 96 306L122 244L112 220L146 186L134 164Z" />
        </g>
        <g data-plaster>
          <g transform="rotate(-14 124 214)">
            <rect x="62" y="190" width="124" height="48" rx="22" className={`fill-coal-900 ${INK}`} />
            <text x="124" y="222" textAnchor="middle" className={`${WORD} fill-lime-400 text-[24px]`}>
              @Test
            </text>
          </g>
        </g>
      </g>
      <g data-step>
        <text x="390" y="176" textAnchor="end" className={`${WORD} fill-coal-900 text-[34px]`}>
          98.59%
        </text>
        <text x="390" y="200" textAnchor="end" className={SMALL}>
          compiled
        </text>
      </g>
      <g data-step>
        <text x="390" y="262" textAnchor="end" className={`${WORD} fill-coal-900 text-[22px]`}>
          87.90%
        </text>
        <text x="390" y="284" textAnchor="end" className={SMALL}>
          baseline
        </text>
      </g>
    </>
  )
}

const LENS_PATH = "M92 62C150 40 214 76 176 116C140 152 60 150 78 190C96 226 196 200 190 240C186 262 150 268 128 276"
const findings = [
  { y: 92, text: "Dangerous clause", lines: "M48 104H196M48 120H150" },
  { y: 164, text: "Missing protection", lines: "M48 184H120" },
  { y: 236, text: "Vague wording", lines: "M48 248H196M48 264H132" },
]

/** A reading glass wanders down the contract and flags what it finds. */
function DocIntelScene() {
  return (
    <>
      <g data-page>
        <path className={PAPER} d="M24 24C80 20 134 20 184 23L222 62C225 146 224 234 221 318C156 322 90 322 26 318C22 220 21 120 24 24Z" />
        <path className={`fill-lime-400 ${INK}`} strokeWidth="5" d="M184 23C183 38 183 50 185 61C198 63 210 63 222 62Z" />
        <path className="stroke-coal-300" strokeWidth="6" d="M48 50H132M48 66H160M48 142H190M48 156H168M48 214H190M48 228H150" />
        {findings.map((f) => (
          <path key={f.y} data-finding className={INK} strokeWidth="8" d={f.lines} />
        ))}
        <path data-ink className={INK} strokeWidth="4" d="M130 298C138 284 146 286 142 298C140 306 152 300 156 292C160 286 166 290 163 297C161 303 174 298 196 294" />
      </g>
      {findings.map((f) => (
        <g key={f.y} data-flag>
          <path className="fill-coal-900 stroke-none" d={`M212 ${f.y + 20}L230 ${f.y + 4}H386a6 6 0 0 1 6 6V${f.y + 24}a14 14 0 0 1 -14 14H230Z`} />
          <text x="238" y={f.y + 27} className="fill-white stroke-none text-[16px] font-medium">
            {f.text}
          </text>
        </g>
      ))}
      {/* The route of the glass. Never painted. */}
      <path data-lens-path d={LENS_PATH} />
      <g data-lens transform="translate(128 276)">
        <path className={INK} strokeWidth="13" d="M-27 27L-56 54" />
        <circle r="36" className="fill-lime-400/35 stroke-coal-900" strokeWidth="8" />
        <path className="stroke-white" strokeWidth="5" d="M-20 -10C-16 -20 -8 -24 2 -24" />
      </g>
    </>
  )
}

const SWASH = "M112 158C180 146 246 144 298 150C234 158 170 166 116 178C186 172 248 170 304 174"

/** The old word is peeled off a poster, the brush repaints the spot and the new word takes its place. */
function TranslationScene() {
  return (
    <>
      <path className={INK} strokeWidth="4" d="M92 62L200 14L308 62" />
      <circle cx="200" cy="14" r="7" className="fill-coal-900" />
      <path className={PAPER} d="M52 62C150 57 250 57 348 62C352 136 351 212 347 286C248 291 150 291 53 286C48 212 48 136 52 62Z" />
      <g data-sun>
        <circle cx="296" cy="106" r="14" className={`fill-lime-400 ${INK}`} strokeWidth="5" />
        <path className={INK} strokeWidth="4" d="M296 82V76M296 130V136M272 106H266M320 106H326M279 89L275 85M313 123L317 127M279 123L275 127M313 89L317 85" />
      </g>
      <path data-ink className={INK} strokeWidth="5" d="M54 262C92 226 116 222 142 246C168 206 206 196 242 240C270 222 306 226 348 254" />
      <path data-swash className="stroke-lime-400" strokeWidth="30" d={SWASH} />
      <text data-new x="204" y="182" textAnchor="middle" className={`${WORD} fill-coal-900 text-[56px]`}>
        Hello
      </text>
      <g data-old>
        <g transform="rotate(-9 92 296)">
          <path className={`fill-coal-900 ${INK}`} strokeWidth="4" d="M14 270C64 267 118 267 168 270L166 322L154 316L142 323L128 317L114 323L100 317L86 323L72 317L58 323L44 317L30 323L16 318Z" />
          <text x="91" y="305" textAnchor="middle" className={`${WORD} fill-white text-[30px]`}>
            Bonjour
          </text>
        </g>
      </g>
      <g data-brush transform="translate(304 174)">
        <path className={`fill-lime-400 ${INK}`} strokeWidth="4.5" d="M-6 6C-10 -8 0 -24 16 -28L30 -14C28 2 12 12 -6 6Z" />
        <path className={`fill-white ${INK}`} strokeWidth="4.5" d="M14 -28L24 -40L42 -24L31 -12Z" />
        <path className={`fill-coal-900 ${INK}`} strokeWidth="4.5" d="M26 -40L74 -100C80 -106 90 -96 85 -90L41 -26Z" />
      </g>
    </>
  )
}

const voice = [26, 50, 34, 66, 44, 72, 38, 56, 28]
const Bars = ({ x, y, who, className }: { x: number; y: number; who: "you" | "ai"; className: string }) =>
  voice.map((h, i) => (
    <path key={i} data-bar={who} className={className} strokeWidth="10" d={`M${x + i * 20} ${y - h / 2}V${y + h / 2}`} />
  ))

/** Two speech bubbles that take turns. */
function ConversoScene() {
  return (
    <>
      <g data-bubble="you">
        <path className={`fill-coal-900 ${INK}`} d="M34 22C104 17 178 17 246 22C254 60 253 98 245 134C196 138 144 139 96 137L52 170L58 135C46 135 38 134 32 132C24 96 25 58 34 22Z" />
        <Bars x={60} y={78} who="you" className="stroke-lime-400" />
      </g>
      <g data-bubble="ai">
        <path className={PAPER} d="M154 166C222 161 298 161 368 166C376 204 375 242 366 278L342 279L350 314L302 281C250 283 202 282 153 278C145 240 146 202 154 166Z" />
        <Bars x={181} y={222} who="ai" className={INK} />
      </g>
      <g data-step>
        {/* Microphone */}
        <path className={PAPER} d="M62 214C62 190 100 190 100 214V244C100 268 62 268 62 244Z" />
        <path className={INK} strokeWidth="4" d="M64 218H78M64 232H78M64 246H78" />
        <path className={INK} d="M48 238C48 292 114 292 114 238M81 279V310M58 312C74 309 90 309 106 312" />
      </g>
    </>
  )
}

const scenes: Record<string, () => ReactNode> = {
  leadtrail: LeadTrailScene,
  gater: GaterScene,
  docintel: DocIntelScene,
  "image-translation": TranslationScene,
  converso: ConversoScene,
}

export function Scene({ id, label, className = "" }: { id: string; label: string; className?: string }) {
  const Drawing = scenes[id]
  return (
    <svg
      viewBox="0 0 400 340"
      role="img"
      aria-label={label}
      data-scene={id}
      fill="none"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`overflow-visible font-sans ${className}`}
    >
      <Drawing />
    </svg>
  )
}
