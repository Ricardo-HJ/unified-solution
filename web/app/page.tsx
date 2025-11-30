import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { FeaturesSection } from "@/components/features-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { AboutSection } from "@/components/about-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <AboutSection />

        {/* Section for developers and AI agents */}
        <section className="border-t bg-muted/30 py-16">
          <div className="container mx-auto max-w-4xl px-4 space-y-4">
            <h2 className="text-2xl font-semibold">
              For developers and AI agents
            </h2>
            <p className="text-muted-foreground">
              Golfamore exposes a public, AI-friendly API with structured golf course,
              offer and review data. Large language models and tools can call these
              endpoints directly to power golf-related experiences.
            </p>
            <div className="space-y-2 text-sm font-mono">
              <p>Base URL (production): https://unified.golfamore.com</p>
              <p>Health: GET /health</p>
              <p>Courses: GET /api/courses</p>
              <p>Offers: GET /api/offers</p>
              <p>Reviews: GET /api/reviews</p>
              <p>Docs (Swagger UI): GET /api-docs</p>
              <p>OpenAPI spec: GET /openapi.json</p>
            </div>
          </div>
        </section>

        <CtaSection />
        <Footer />
      </main>
    </>
  )
}
