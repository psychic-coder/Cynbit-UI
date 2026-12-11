import { BlueprintBuilder } from '@/components/blueprint-builder'

export function ScopeEstimatorSection() {
  return (
    <section
      id="scope"
      aria-labelledby="scope-heading"
      className="border-y border-border bg-card/60"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:py-28">
        <div className="max-w-md lg:sticky lg:top-28">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#475569] uppercase">
            AI scope builder
          </p>
          <h2
            id="scope-heading"
            className="mt-4 text-4xl font-semibold text-balance sm:text-5xl"
          >
            Scope the build before you commit.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Share your domain, scale, timeline, and goal to receive a tailored architecture, delivery roadmap,
            measurable baselines, and an exportable technical brief.
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <BlueprintBuilder />
        </div>
      </div>
    </section>
  )
}
