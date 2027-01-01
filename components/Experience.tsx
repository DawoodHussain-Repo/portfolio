import { StageTrack } from "@/components/more/StageTrack"
import { Heading } from "@/components/ui/Heading"
import { Reveal } from "@/components/ui/Reveal"
import { Container, Section } from "@/components/ui/Section"

export function Experience() {
  return (
    // The next section does not overlap this one, so it needs no extra room at the bottom.
    <Section
      id="experience"
      tone="soft"
      corner="left"
      flush
      className="pt-24 pb-24 md:pt-36 md:pb-36"
      aria-labelledby="experience-title"
    >
      <Container>
        <Heading id="experience-title">Freelance since 2024</Heading>
        <StageTrack className="mt-14 md:mt-24" />
        <Reveal className="mt-14 grid gap-x-12 gap-y-6 md:mt-20 md:grid-cols-2 lg:grid-cols-12">
          <p data-reveal className="text-lead lg:col-span-5">
            I build web applications for clients in <span className="whitespace-nowrap">e-commerce</span> and services, and run
            each project from the first requirements to the work after launch. I’m self-employed and work remotely.
          </p>
          <p data-reveal className="text-lead text-muted lg:col-span-5 lg:col-start-7">
            I mostly use React, Next.js, Node.js and MongoDB. I handle the architecture, database design and deployment
            myself.
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}
