import type { ReactNode } from "react"
import { GithubLogo } from "@phosphor-icons/react/dist/ssr/GithubLogo"
import { ContractPage } from "@/components/more/ContractPage"
import { SignSwap } from "@/components/more/SignSwap"
import { VoiceWave } from "@/components/more/VoiceWave"
import { ButtonLink } from "@/components/ui/Button"
import { Heading } from "@/components/ui/Heading"
import { Container, Section } from "@/components/ui/Section"
import { Surface } from "@/components/ui/Surface"
import { repos, site } from "@/lib/site"

const sheet = "scroll-mt-20 overflow-clip lg:min-h-[clamp(34rem,100svh-8rem,46rem)] lg:scroll-mt-24"

const Stack = ({ children }: { children: ReactNode }) => <p className="mt-6 font-medium">{children}</p>

export function Gallery() {
  return (
    <Section id="more-work" tone="page" corner="right" aria-labelledby="more-work-title">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
          <Heading id="more-work-title">More that I built</Heading>
          <ButtonLink href={site.github} variant="quiet" icon={<GithubLogo />}>
            My GitHub
          </ButtonLink>
        </div>

        <div className="mt-12 space-y-5 lg:mt-20 lg:space-y-8">
          <Surface
            as="article"
            id="docintel"
            look="soft"
            hook="tl"
            className={`${sheet} grid gap-10 p-5 pb-10 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:py-0`}
          >
            <div className="max-lg:order-1 lg:col-span-5 lg:self-end lg:py-14">
              <Heading as="h3">DocIntel</Heading>
              <p className="mt-6 max-w-[32ch] text-lead">
                Upload a PDF contract and get back a structured analysis of its risks.
              </p>
              <p className="mt-4 max-w-[46ch] text-muted">
                I compared a RAG pipeline with prompting the model directly, and shipped the one that was leaner and
                performed better.
              </p>
              <Stack>Next.js, LangChain.js, Groq, Vercel</Stack>
              <ButtonLink href={repos.docintel} variant="solid" icon={<GithubLogo />} className="mt-6">
                View code
              </ButtonLink>
              <p className="mt-6 text-sm text-muted">The page shown is an example, not a real contract.</p>
            </div>
            {/* On desktop the page runs off the bottom of the sheet. */}
            <div className="relative lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
              <ContractPage className="lg:absolute lg:inset-x-0 lg:top-14 lg:rounded-b-none" />
            </div>
          </Surface>

          <Surface
            as="article"
            id="image-translation"
            look="lime"
            hook="tr"
            className={`${sheet} grid gap-10 p-5 pb-10 sm:p-10 lg:grid-cols-[minmax(0,1fr)_clamp(17rem,27vw,26rem)] lg:gap-[5%] lg:px-14 lg:py-0`}
          >
            <div className="max-lg:order-1 lg:order-2 lg:self-end lg:py-14">
              <Heading as="h3">Image translation</Heading>
              <p className="mt-6 text-lead">
                Reads the words in an image, translates them and puts them back in the same place.
              </p>
              <p className="mt-4">
                The pipeline has eight nodes. Text that is already in English leaves early. It checks its own result
                and retries the translation once. If that fails too, it returns what it has.
              </p>
              <Stack>FastAPI, Tesseract OCR, Gemini API, Pillow</Stack>
              <ButtonLink href={repos.imageTranslation} variant="solid" icon={<GithubLogo />} className="mt-6">
                View code
              </ButtonLink>
              <p className="mt-6 text-sm">The sign is an example, drawn for this page.</p>
            </div>
            <div className="overflow-hidden pb-10 lg:flex lg:items-center lg:overflow-visible lg:pb-0">
              <SignSwap className="block h-auto w-full" />
            </div>
          </Surface>

          <Surface
            as="article"
            id="converso"
            look="coal"
            hook="tl"
            className={`${sheet} flex flex-col gap-10 p-5 pt-12 pb-10 sm:p-10 lg:gap-12 lg:p-14`}
          >
            <VoiceWave className="h-56 lg:h-auto lg:min-h-56 lg:grow" />
            <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
              <Heading as="h3" className="lg:col-span-4">
                Converso
              </Heading>
              <p className="max-w-[30ch] text-lead lg:col-span-4">
                Real-time voice conversations with AI, through Vapi AI.
              </p>
              <div className="lg:col-span-4">
                <p className="text-muted">
                  Access depends on the subscription tier. Sign-in runs on Clerk and errors go to Sentry. I built it
                  end to end. It has not launched to paying users yet.
                </p>
                <p className="mt-4 font-medium">Next.js, Supabase, Vapi AI, Clerk</p>
              </div>
            </div>
          </Surface>
        </div>
      </Container>
    </Section>
  )
}
