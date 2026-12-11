import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { OrbitalSystem } from '@/components/orbital-system'
import { StartDiscoveryButton } from '@/components/start-discovery-button'
import { cn } from '@/lib/utils'

export function HeroSection() {
  return (
    <section
      id="company"
      aria-labelledby="hero-heading"
      className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-2 lg:py-24"
    >
      <div className="max-w-2xl">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase">
          <span aria-hidden="true" className="size-2 rounded-full bg-gold" />
          The Optimistic Architect
        </p>

        <h1
          id="hero-heading"
          className="mt-6 text-5xl leading-[1.05] font-semibold text-balance sm:text-6xl lg:text-7xl"
        >
          Architecting the future with <span className="text-primary">AI agents.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-foreground/75">
          Cynbit Technologies designs and ships custom AI agents, SaaS products, and cloud infrastructure for B2B
          teams that need software to hold up in production.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <StartDiscoveryButton size="lg" className="h-12 rounded-full px-6 text-base">
            Start discovery
            <ArrowRight />
          </StartDiscoveryButton>
          <a
            href="#pillars"
            aria-label="Explore Cynbit's foundational pillars and solutions"
            className={cn(
              buttonVariants({ variant: 'outline', size: 'lg' }),
              'min-h-11 rounded-full border-foreground/25 bg-card px-6 text-base hover:border-foreground/50',
            )}
          >
            Explore solutions
          </a>
        </div>
      </div>

      <OrbitalSystem />
    </section>
  )
}
