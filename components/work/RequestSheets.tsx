import type { ReactNode } from "react"
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple"
import { Gauge } from "@phosphor-icons/react/dist/ssr/Gauge"
import { ListMagnifyingGlass } from "@phosphor-icons/react/dist/ssr/ListMagnifyingGlass"
import { PencilSimpleLine } from "@phosphor-icons/react/dist/ssr/PencilSimpleLine"
import { Surface } from "@/components/ui/Surface"
import { DialSpot, PencilSpot } from "@/components/work/scenes"

const details = [
  ["Item", "Hex bolts"],
  ["Size", "M12 x 60"],
  ["Finish", "Zinc plated"],
  ["Quantity", "500 pcs"],
]

const TITLE = "flex items-center gap-2.5 font-display font-medium [&>svg]:size-5 [&>svg]:shrink-0"
const PAD = "px-5 pt-5 sm:px-6 [@media(min-height:800px)]:pt-6"
/** Room for the next sheet, which lies 2rem over this one. */
const COVERED = "pb-13 [@media(min-height:800px)]:pb-15"

/** A word the extraction step picks up. The slab is a layer of its own, so GSAP can wipe it in. */
const Found = ({ name, children }: { name: string; children: ReactNode }) => (
  <span data-found={name} className="relative isolate inline-block px-0.5">
    <span data-slab aria-hidden="true" className="absolute inset-0 -z-10 origin-left bg-lime-400" />
    {children}
  </span>
)

/**
 * One request as four flat sheets. Each lies over the last and sits further left, like the slit in the logo.
 * GSAP hooks: [data-sheet], [data-slab], [data-found], [data-detail], [data-needle], [data-reply], [data-pen].
 */
export function RequestSheets() {
  return (
    <ol aria-label="How one request moves through LeadTrail" className="[&>li]:relative [&>li]:w-[91%] lg:[&>li]:w-[85%] xl:[&>li]:w-[76%]">
      <li data-sheet data-theme="light" className="ml-[9%] lg:ml-[15%] xl:ml-[24%]">
        <Surface look="page" hook="tr" className={`${PAD} ${COVERED}`}>
          <h3 className={TITLE}>
            <EnvelopeSimple aria-hidden="true" />
            A buyer sends an email
          </h3>
          <p className="mt-3 text-lead">
            Please quote <Found name="Quantity">500 pcs</Found> <Found name="Size">M12 x 60</Found> <Found name="Item">hex bolts</Found>,{" "}
            <Found name="Finish">zinc plated</Found>.
          </p>
        </Surface>
      </li>

      <li data-sheet className="-mt-8 ml-[6%] lg:ml-[10%] xl:ml-[16%]">
        <Surface look="sunk" hook="none" className={`${PAD} ${COVERED}`}>
          <h3 className={TITLE}>
            <ListMagnifyingGlass aria-hidden="true" />
            Claude Haiku extracts the details
          </h3>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
            {details.map(([name, value]) => (
              <div key={name}>
                <dt className="text-sm text-muted">{name}</dt>
                <dd data-detail={name} className="mt-1 w-fit rounded-l-edge rounded-r-lg bg-lime-400 px-2 py-0.5 font-medium whitespace-nowrap text-coal-900">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Surface>
      </li>

      <li data-sheet className="-mt-8 ml-[3%] lg:ml-[5%] xl:ml-[8%]">
        <div className={`flex items-center justify-between gap-6 rounded-edge bg-coal-700 ${PAD} ${COVERED}`}>
          <h3 className={TITLE}>
            <Gauge aria-hidden="true" />
            LangChain scores the lead
          </h3>
          <DialSpot className="h-12 shrink-0 sm:h-20" />
        </div>
      </li>

      <li data-sheet className="-mt-8">
        <Surface look="lime" hook="bl" className={`${PAD} pb-8`}>
          <h3 className={TITLE}>
            <PencilSimpleLine aria-hidden="true" />
            A reply is drafted
          </h3>
          <p data-reply className="mt-3 pr-16 sm:pr-24">
            Hello, thank you for your request for 500 hex bolts, M12 x 60, zinc plated. Could you confirm the strength
            grade and the date you need them?
          </p>
          <span data-pen className="absolute right-4 bottom-6 sm:right-7">
            <PencilSpot className="h-20 sm:h-24" />
          </span>
        </Surface>
      </li>
    </ol>
  )
}
