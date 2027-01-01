import { FileText } from "@phosphor-icons/react/dist/ssr/FileText"
import { ButtonLink } from "@/components/ui/Button"
import { Heading } from "@/components/ui/Heading"
import { Reveal } from "@/components/ui/Reveal"
import { Container, Section } from "@/components/ui/Section"
import { site } from "@/lib/site"

const degree = [
  ["Degree", "B.S. in Software Engineering"],
  ["Campus", "Islamabad"],
  ["Graduated", "June 2026"],
  ["CGPA", "3.19 out of 4"],
]

export function About() {
  return (
    <Section id="about" tone="soft" corner="left" aria-labelledby="about-title">
      <Container className="grid gap-14 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-12 lg:gap-24">
        {/* Cut-out photo standing on a quiet panel shaped like the left hook of the logo. */}
        <div className="w-full max-w-sm overflow-hidden rounded-t-edge rounded-b-full bg-sunk md:max-w-none">
          <img
            src="/portrait.webp"
            alt="Portrait of Dawood Hussain"
            width={960}
            height={1200}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>

        <div>
          <Heading id="about-title">
            Software engineering at <span className="whitespace-nowrap">FAST NUCES</span>
          </Heading>
          <Reveal>
            <p data-reveal className="mt-7 max-w-[38ch] text-lead">
              I like joining full-stack work with language models to solve business problems.
            </p>
            <dl data-reveal className="mt-10 max-w-xl">
              {degree.map(([term, value]) => (
                <div key={term} className="grid grid-cols-[7.5rem_1fr] border-t border-line py-3.5">
                  <dt className="text-muted">{term}</dt>
                  <dd className="font-medium tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <div data-reveal className="mt-8">
              <ButtonLink href={site.cv} target="_blank" rel="noopener noreferrer" variant="solid" icon={<FileText />}>
                Read my CV
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
