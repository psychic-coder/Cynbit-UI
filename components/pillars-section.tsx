import { CapabilityPills } from '@/components/capability-pills'
import { ProductPreviews } from '@/components/product-previews'

export function PillarsSection() {
  return (
    <section
      id="pillars"
      aria-labelledby="pillars-heading"
      className="mx-auto max-w-7xl px-6 py-20 lg:py-28"
    >
      <h2 id="pillars-heading" className="text-4xl font-semibold text-balance sm:text-5xl">
        Foundational pillars.
      </h2>

      <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2">
        <article id="solutions" className="flex flex-col gap-8 rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-10">
          <header>
            <h3 className="text-2xl font-semibold">Custom IT infrastructure</h3>
            <p className="mt-3 leading-relaxed text-[#475569]">
              We design, build, and run the systems behind your product, from AI pipelines to cloud platforms.
            </p>
          </header>
          <CapabilityPills />
        </article>

        <article className="flex flex-col gap-8 rounded-3xl bg-primary p-8 text-primary-foreground sm:p-10">
          <header>
            <h3 className="text-2xl font-semibold">Proprietary SaaS suite</h3>
            <p className="mt-3 leading-relaxed text-white/90">
              Tools we build and run ourselves, held to the same engineering standards we deliver to clients.
            </p>
          </header>
          <ProductPreviews />
        </article>
      </div>
    </section>
  )
}
