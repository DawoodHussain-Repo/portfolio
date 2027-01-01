import type { ReactNode } from "react"

const ink = "stroke-ink"
const lime = "fill-lime-400 stroke-none"

/** Five small ink drawings, one per project. Each links to its project further down the page. */
const doodles: { id: string; name: string; place: string; art: ReactNode }[] = [
  {
    id: "leadtrail",
    name: "LeadTrail",
    place: "top-0 -left-1.5 sm:left-0 lg:-top-[8%] lg:left-[1%]",
    // A request for a quote arrives by email.
    art: (
      <>
        <path data-tint className={lime} d="M24 36C60 33 100 34 134 36C136 58 135 82 133 104C96 107 56 106 24 104Z" />
        <path data-line className={ink} d="M14 28C50 25 92 26 126 28C128 50 127 74 125 95C90 98 50 97 16 95C13 74 13 50 14 28Z" />
        <path data-line className={ink} d="M15 30C34 48 54 62 70 65C87 61 107 47 125 30" />
        <path data-line className={ink} strokeWidth="4" d="M18 92C30 80 42 70 50 64M122 92C111 80 99 70 91 63" />
      </>
    ),
  },
  {
    id: "docintel",
    name: "DocIntel",
    place: "top-[max(30%,5.9rem)] sm:top-[max(30%,8rem)] -left-1.5 sm:left-0 lg:top-[13%] lg:left-[15%]",
    // A contract with the risky lines marked.
    art: (
      <>
        <path data-tint className="stroke-lime-400" strokeWidth="13" strokeLinecap="butt" d="M44 44H98M44 78H88" />
        <path data-line className={ink} d="M35 8C52 6 70 7 86 7L109 30C110 54 109 80 108 104C84 106 58 105 34 104C32 72 33 38 35 8Z" />
        <path data-line className={ink} strokeWidth="4" d="M86 8C85 16 85 24 86 31C94 32 101 31 108 30" />
        <path data-line className={ink} strokeWidth="4" d="M48 27H72M48 61H92M48 92H70" />
        <path data-line className="stroke-coal-900" strokeWidth="4" d="M50 44H92M50 78H82" />
      </>
    ),
  },
  {
    id: "image-translation",
    name: "Image translation",
    place: "max-lg:hidden lg:top-[46%] lg:left-[1%]",
    // The same card in two scripts.
    art: (
      <>
        <path data-tint className={lime} d="M66 46C90 44 112 45 134 46C135 66 135 88 133 108C110 110 88 109 66 108Z" />
        <path data-line className={ink} d="M58 74C42 75 26 75 12 73C10 52 11 28 13 8C36 6 58 7 80 8C81 16 81 24 81 32" />
        <path data-line className={ink} d="M58 40C82 38 104 39 127 40C129 60 128 82 126 101C104 103 80 102 59 101C57 80 57 60 58 40Z" />
        <path data-line className={ink} d="M28 60C34 45 39 32 44 20C47 27 49 30 51 34M33 46H49" />
        <path data-line className="stroke-coal-900" d="M93 51V59M76 62C88 60 101 60 114 61M107 63C102 79 90 89 77 94M82 64C89 78 100 88 114 92" />
      </>
    ),
  },
  {
    id: "gater",
    name: "GATeR",
    place: "top-0 -right-1.5 sm:right-0 lg:-top-[8%] lg:right-[1%]",
    // Walking the knowledge graph to a test that passes.
    art: (
      <>
        <circle data-tint className={lime} cx="100" cy="66" r="27" />
        <path data-line className={ink} d="M43 34C52 39 62 45 73 52M31 41C30 54 31 66 33 77M46 88C56 85 66 80 75 76M46 24C58 21 68 19 78 18" />
        <path data-line className={ink} d="M32 14C42 14 46 21 45 28C44 36 38 40 31 40C22 40 18 33 19 26C20 18 25 14 32 14Z" />
        <path data-line className={ink} d="M34 78C43 78 47 84 46 91C45 99 39 103 32 102C24 101 20 95 21 89C22 82 27 78 34 78Z" />
        <path data-line className={ink} d="M88 7C96 7 100 13 99 19C98 26 93 29 87 28C80 27 77 22 78 16C79 10 83 7 88 7Z" />
        <path data-line className={ink} d="M97 37C114 36 125 48 124 64C123 82 110 92 95 91C79 90 69 78 71 62C72 47 83 38 97 37Z" />
        <path data-line className="stroke-coal-900" strokeWidth="6" d="M84 65C88 69 91 73 94 77C99 67 105 59 112 52" />
      </>
    ),
  },
  {
    id: "converso",
    name: "Converso",
    place: "top-[max(30%,5.9rem)] sm:top-[max(30%,8rem)] -right-1.5 sm:right-0 lg:top-[13%] lg:right-[15%]",
    // A conversation you hear.
    art: (
      <>
        <path data-tint className={lime} d="M26 22C60 18 100 19 134 23C137 42 136 66 133 86C116 88 92 89 72 88L50 108L50 88C42 88 34 87 27 86C23 66 23 42 26 22Z" />
        <path data-line className={ink} d="M17 13C52 9 92 10 125 14C128 34 127 56 124 76C106 79 84 80 64 79C56 87 48 94 40 101C41 93 41 86 41 79C33 79 25 78 18 77C14 56 14 34 17 13Z" />
        <path data-line className="stroke-coal-900" strokeWidth="6" d="M38 38V52M52 31V59M66 27V65M80 34V56M94 28V62M108 38V52" />
      </>
    ),
  },
]

export function ProjectDoodles() {
  return (
    <ul aria-label="Projects" className="contents">
      {doodles.map(({ id, name, place, art }) => (
        <li key={id} className={`absolute z-10 ${place}`}>
          <a href={`#${id}`} data-sketch className="group/doodle flex w-20 flex-col items-center gap-1 sm:w-36 lg:w-40">
            <svg
              viewBox="0 0 144 112"
              fill="none"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="w-[4.25rem] overflow-visible sm:w-28 lg:w-[min(8.5vw,15svh,9.5rem)]"
            >
              {art}
            </svg>
            <span className="rounded-l-edge rounded-r-dee px-1.5 py-0.5 font-display text-sm font-medium whitespace-nowrap transition-colors duration-200 group-hover/doodle:bg-lime-400 group-hover/doodle:text-coal-900 sm:px-2.5 sm:text-base">
              {name}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
