import { HOOK_A_UNDER, HOOK_B } from "@/lib/brand"

/**
 * The drawing itself, without motion. Mascot.tsx animates it through the data attributes.
 *
 * Colour: outer contours are `ink`, so they turn white on the dark theme. Skin, hair and the lines
 * inside them are fixed, so his hair and beard stay dark in both themes.
 *
 * data-ink   strokes that draw on      data-blot  solid shapes, outline first, then the fill
 * data-fill  flat colour under lines   data-lime  the lime, printed a little off the lines
 */

const ink = "stroke-ink"
const coal = "stroke-coal-900"
const skin = "fill-white stroke-none"

/** One line across the page: it tangles, straightens out and becomes the desk. */
const DESK =
  "M-3000 650C-1800 654-600 648-310 651C-262 651-250 632-240 606C-228 556-180 484-134 496C-88 508-98 602-142 630C-180 654-228 622-220 574C-212 518-138 518-102 560C-68 600-88 648-126 634C-172 616-208 540-176 512C-144 486-80 540-76 586C-74 626-120 628-118 594C-116 562-68 566-58 600C-52 624-76 636-78 618C-78 598-46 602-34 628C-26 646-14 651 10 651C160 647 420 653 3600 650"

/** His stack, as a stack of books, bottom first. All names are from the CV. */
const BOOKS = [
  { name: "PostgreSQL", x: 688, w: 196, lime: false },
  { name: "FastAPI", x: 702, w: 172, lime: true },
  { name: "Next.js", x: 692, w: 180, lime: false },
  { name: "LangChain", x: 708, w: 168, lime: false },
]

export function DoodleArt() {
  return (
    <g fill="none" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
      <g data-person className="pointer-events-auto cursor-pointer">
      {/* Hoodie */}
      <path
        data-lime
        transform="translate(9 7)"
        className="fill-lime-400"
        d="M206 374C170 386 156 414 170 441C138 450 116 464 101 492C80 530 68 570 66 606C66 630 80 642 100 642L472 642C494 642 506 630 506 608C504 570 492 530 471 492C456 464 430 450 397 440C410 412 394 386 360 372Z"
      />
      <g data-body>
        {/* Shoulder, upper arm and elbow in one line. The elbow is a circle of 34 around ELBOW. */}
        <path data-ink className={ink} d="M176 442C142 450 116 464 100 492C80 530 68 570 66 610A34 34 0 0 0 100 644" />
        <path data-ink className={ink} d="M394 440C430 450 456 464 472 492C492 530 504 570 506 610A34 34 0 0 1 472 644" />
        <path data-ink className={ink} strokeWidth="3" d="M160 440C130 449 108 464 93 489C82 508 74 528 68 549" />
        {/* Inside of each elbow: down the upper arm, then along the forearm behind the lid */}
        <path data-ink className={coal} strokeWidth="5" d="M150 514C143 532 139 550 141 563C143 575 156 577 190 577" />
        <path data-ink className={coal} strokeWidth="5" d="M422 514C429 532 433 550 431 563C430 571 424 575 414 576" />
        <path data-ink className={ink} strokeWidth="6" d="M100 644C120 645 150 644 190 642" />

        {/* Neck and T-shirt */}
        <path
          data-fill
          className={skin}
          d="M212 340C216 380 214 404 204 418C228 452 256 476 281 496C308 476 340 448 358 416C350 400 348 376 350 336Z"
        />
        <path data-ink className={coal} strokeWidth="5.5" d="M217 352C219 382 215 402 206 417" />
        <path data-ink className={coal} strokeWidth="5.5" d="M348 350C346 380 349 400 356 416" />
        <path data-ink className={coal} strokeWidth="4.5" d="M222 436C252 450 310 450 342 433" />
        <path data-ink className={coal} strokeWidth="2.5" d="M236 449C262 459 302 459 328 447" />

        {/* Hood and cords */}
        <path data-ink className={ink} d="M206 376C172 386 155 414 169 441C194 470 236 480 270 500" />
        <path data-ink className={ink} d="M358 374C394 386 411 412 398 440C374 470 330 480 294 500" />
        <path data-ink className={coal} strokeWidth="5.5" d="M203 416C220 446 252 474 282 500C312 474 344 446 359 414" />
        <path data-ink className={coal} strokeWidth="3.5" d="M186 408C181 418 181 428 187 437M379 404C385 414 386 424 381 434" />
        <path data-ink className={coal} strokeWidth="5" d="M244 482C238 500 246 514 238 530" />
        <path data-ink className={coal} strokeWidth="5" d="M322 480C330 496 321 512 328 526" />
      </g>

      {/* Head, tilted a little. It never moves, only the face does. */}
      <g transform="rotate(-2.5 281 380)">
        <g data-head>
          <path
            data-fill
            className={skin}
            d="M188 212C166 194 154 214 163 238C169 260 180 272 196 262ZM374 212C396 194 408 214 399 238C393 260 382 272 366 262ZM186 150C184 220 186 290 214 330C240 360 320 362 348 330C376 290 378 220 374 150C340 84 220 84 186 150Z"
          />
          <path data-ink className={ink} strokeWidth="6" d="M183 211C166 197 155 213 163 238C168 258 178 270 190 263" />
          <path data-ink className={ink} strokeWidth="6" d="M379 211C396 197 407 213 399 238C394 258 384 270 372 263" />
          <path data-ink className={coal} strokeWidth="3.5" d="M172 224C180 226 182 235 177 244M390 224C382 226 380 235 385 244" />

          <path
            data-blot
            className="fill-coal-900 stroke-ink"
            strokeWidth="5"
            d="M184 210C178 262 184 308 207 340C226 367 252 383 282 383C311 383 336 366 353 338C374 304 380 262 378 210C374 232 368 250 356 262C352 266 346 269 340 270C326 272 314 265 303 259C295 255 288 258 281 263C274 258 267 255 259 259C248 265 236 272 222 270C216 269 210 266 206 262C194 250 188 232 184 210Z"
          />
          <path
            data-detail
            className="stroke-white"
            strokeWidth="2.5"
            d="M204 300C207 313 212 322 218 330M224 326C229 336 236 343 243 348M264 348C266 355 269 361 273 365M300 347C299 355 296 361 292 365M334 326C330 335 325 341 319 346M356 300C353 313 349 322 344 329"
          />

          <path
            data-blot
            className="fill-coal-900 stroke-ink"
            strokeWidth="5"
            d="M184 222C172 204 164 182 165 156C165 118 183 82 216 59C247 37 291 25 323 33C339 37 352 44 363 56C358 54 354 54 350 55C368 63 383 78 391 97C387 93 383 92 379 92C390 108 397 126 398 147C395 142 392 140 389 139C391 168 387 196 378 222C372 206 372 186 365 165C358 147 347 132 334 122C338 129 340 136 340 142C325 122 297 110 268 110C246 110 226 118 212 134C200 148 197 166 196 184C195 198 191 212 184 222Z"
          />
          <path
            data-detail
            className="stroke-white"
            strokeWidth="3"
            d="M214 118C217 92 233 68 261 52M237 105C243 83 260 65 287 53M262 99C270 81 287 67 312 61M290 101C300 86 317 76 337 77M318 110C330 98 346 93 362 98M346 126C356 118 367 117 377 122M179 190C175 164 179 132 197 106"
          />
          <path data-ink className={ink} strokeWidth="3" d="M384 82C398 79 411 86 416 99M171 108C161 108 153 115 151 126" />

          <g data-face>
            <path
              data-brows
              data-detail
              className="fill-coal-900 stroke-coal-900"
              strokeWidth="3"
              d="M207 191C212 170 244 163 269 180L272 186L266 193C247 184 226 184 211 198ZM355 191C350 170 320 163 295 180L292 186L298 193C316 184 336 184 351 198Z"
            />
            <g data-calm>
              <g data-blink>
                <g data-glance>
                  <g data-look className="fill-coal-900">
                    <ellipse data-detail cx="239" cy="217" rx="9" ry="10.5" />
                    <ellipse data-detail cx="324" cy="217" rx="9" ry="10.5" />
                  </g>
                </g>
                <path data-ink className={coal} strokeWidth="5.5" d="M219 213C228 204 246 203 257 210M305 210C316 203 334 204 343 213" />
              </g>
            </g>
            <path
              data-happy
              className={`${coal} invisible opacity-0`}
              strokeWidth="6"
              d="M221 219C229 204 246 204 254 219M308 219C316 204 333 204 341 219"
            />
            <path data-ink className={coal} strokeWidth="5" d="M285 202C284 217 273 228 269 236C266 245 281 249 292 243" />
            <path data-calm data-detail className="stroke-white" strokeWidth="6" d="M254 291C268 299 292 300 310 287" />
            <path
              data-happy
              className="invisible fill-white opacity-0"
              d="M246 284C268 292 296 292 316 283C313 309 299 321 281 321C264 321 250 310 246 284Z"
            />
          </g>
        </g>
      </g>

      {/* His left forearm. Drawn upright, turned down behind the lid at rest. GSAP turns it back up around the
          elbow. Its round end matches the elbow above, so the joint holds at every angle. */}
      <g transform="rotate(-90 472 610)">
        <g data-arm>
          {/* White edge, so the fingers keep their dark lines on the dark theme. */}
          <path
            data-fill
            className="fill-white stroke-white"
            strokeWidth="14"
            d="M454 494C453 476 447 464 439 450C431 437 443 428 453 438L461 447C458 424 453 404 453 389C453 376 468 375 471 388L477 416C477 398 476 381 478 369C480 358 494 358 495 370L496 414C499 398 502 385 506 375C510 365 523 369 522 380L517 421C521 411 526 402 531 396C538 388 548 395 544 405C536 432 520 464 492 494Z"
          />
          <path
            data-ink
            className={coal}
            strokeWidth="5.5"
            d="M454 494C453 476 447 464 439 450C431 437 443 428 453 438L461 447C458 424 453 404 453 389C453 376 468 375 471 388L477 416C477 398 476 381 478 369C480 358 494 358 495 370L496 414C499 398 502 385 506 375C510 365 523 369 522 380L517 421C521 411 526 402 531 396C538 388 548 395 544 405C536 432 520 464 492 494"
          />
          <path data-ink className={coal} strokeWidth="3.5" d="M466 452C474 460 480 470 481 481" />
          <path data-fill className="fill-lime-400" d="M441 610C441 566 443 524 447 486H500C502 524 503 566 503 610A31 31 0 0 1 441 610Z" />
          <path data-ink className={ink} strokeWidth="6" d="M472 644A34 34 0 0 1 438 610C438 566 441 524 445 486C462 480 484 480 501 486C503 510 504 530 505 552" />
          {/* Closes the outside of the elbow, only while the forearm is up */}
          <path data-elbow className={`${ink} invisible opacity-0`} strokeWidth="6" d="M505 552C506 572 506 590 506 610A34 34 0 0 1 472 644" />
          <path data-ink className={coal} strokeWidth="4.5" d="M445 506C464 500 484 500 501 506" />
        </g>
      </g>

      {/* Laptop, with the logo on its lid */}
      <g data-laptop>
        <path
          data-ink
          className={`${ink} fill-page`}
          d="M182 512C250 509 322 511 385 510C394 510 398 515 398 523L403 636L163 637L169 524C169 516 173 512 182 512Z"
        />
        <g transform="translate(255 536) scale(.28)">
          <path data-hook="a" className="fill-ink" d={HOOK_A_UNDER} />
          <path data-hook="b" className="fill-lime-400" d={HOOK_B} />
        </g>
        <path
          data-ink
          className={`${ink} fill-page`}
          strokeWidth="6"
          d="M138 636C230 634 332 637 430 635C430 645 423 650 414 650H154C144 650 138 646 138 636Z"
        />
      </g>

      </g>

      {/* Hex bolt, for LeadTrail's fastener distributors */}
      <g data-prop>
        <path data-ink className={ink} strokeWidth="5.5" d="M12 626C11 604 12 586 11 568C17 562 31 562 37 568C36 586 37 604 36 626" />
        <path data-ink className={ink} strokeWidth="3.5" d="M12 582L36 575M12 593L36 586M12 604L36 597M12 615L36 608" />
        <path data-ink className={ink} strokeWidth="5.5" d="M-3 627C15 625 33 625 51 627L50 649H-2ZM14 627V648M35 627V648" />
      </g>

      {/* Mug */}
      <g data-prop>
        <path data-ink className={ink} d="M560 572C562 600 563 626 568 649H617C621 626 622 600 624 573C602 577 580 577 560 572Z" />
        <path data-ink className={ink} strokeWidth="6" d="M624 588C652 580 652 624 620 626" />
      </g>
      <path data-steam className={ink} strokeWidth="4.5" d="M580 552C570 538 590 528 580 512" />
      <path data-steam className={ink} strokeWidth="4.5" d="M604 550C594 536 614 526 604 508" />

      <g className="max-lg:hidden">
        {BOOKS.map(({ name, x, w, lime }, i) => {
          const y = 606 - i * 43
          return (
            <g key={name} data-book>
              {lime && <path className="fill-lime-400" d={`M${x + 7} ${y + 6}h${w}v41h${-w}z`} />}
              <path
                className={`${ink} ${lime ? "" : "fill-page"}`}
                strokeWidth="5.5"
                d={`M${x} ${y + 1}C${x + w / 3} ${y - 2} ${x + w / 2} ${y + 2} ${x + w} ${y}C${x + w + 3} ${y + 14} ${x + w + 2} ${y + 28} ${x + w - 1} ${y + 42}H${x + 1}C${x - 3} ${y + 28} ${x - 3} ${y + 14} ${x} ${y + 1}Z`}
              />
              <path className={lime ? coal : ink} strokeWidth="4" d={`M${x + 15} ${y + 3}V${y + 40}M${x + w - 15} ${y + 3}V${y + 40}`} />
              <text
                x={x + w / 2}
                y={y + 29}
                textAnchor="middle"
                className={`stroke-none font-display text-[23px] font-medium ${lime ? "fill-coal-900" : "fill-ink"}`}
              >
                {name}
              </text>
            </g>
          )
        })}
      </g>

      {/* Surprise marks, only seen after a tap */}
      <g className={ink} strokeWidth="6">
        <path data-spark className="invisible opacity-0" d="M140 84L112 62" />
        <path data-spark className="invisible opacity-0" d="M196 40L180 8" />
        <path data-spark className="invisible opacity-0" d="M372 34L390 4" />
        <path data-spark className="invisible opacity-0" d="M426 78L456 58" />
      </g>

      <path data-desk className={ink} d={DESK} />
    </g>
  )
}
