import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { WorkIndex } from "@/components/WorkIndex"
import { LeadTrail } from "@/components/LeadTrail"
import { Gater } from "@/components/Gater"
import { Gallery } from "@/components/Gallery"
import { Experience } from "@/components/Experience"
import { StackCoverage } from "@/components/StackCoverage"
import { About } from "@/components/About"
import { Footer } from "@/components/Footer"
import { SmoothAnchors } from "@/components/SmoothAnchors"

export default function Home() {
  return (
    <>
      <SmoothAnchors />
      <Header />
      <main id="main">
        <Hero />
        <WorkIndex />
        <LeadTrail />
        <Gater />
        <Gallery />
        <Experience />
        {/* Draws its own shell, so the room for the next overlapping corner is added here. */}
        <div className="bg-page pb-hook">
          <StackCoverage />
        </div>
        <About />
      </main>
      <Footer />
    </>
  )
}
