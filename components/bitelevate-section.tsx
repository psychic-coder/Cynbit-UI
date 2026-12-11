import { ArrowRight, Code2, Palette, Sparkles } from 'lucide-react'
import { StartDiscoveryButton } from '@/components/start-discovery-button'

const TRACKS = [
  {
    title: 'Full-Stack Web',
    detail: 'Build accessible, typed web products from interface to API and database.',
    icon: Code2,
  },
  {
    title: 'UI/UX Systems',
    detail: 'Turn user research and interface patterns into reusable product systems.',
    icon: Palette,
  },
  {
    title: 'Python & AI',
    detail: 'Prototype useful AI workflows with Python, evaluation, and responsible controls.',
    icon: Sparkles,
  },
]

export function BitElevateSection() {
  return (
    <section id="bitelevate" aria-labelledby="bitelevate-heading" className="bg-[#0B131E] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:py-28">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#E9B96F] uppercase">BitElevate · 60-day tracks</p>
          <h2 id="bitelevate-heading" className="mt-4 text-4xl font-semibold text-balance sm:text-5xl">
            Learn by shipping real work.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/85">
            Remote engineering tracks pair structured mentorship with practical projects, thoughtful reviews, and a portfolio-ready outcome.
          </p>
          <StartDiscoveryButton className="mt-7 min-h-11 rounded-full bg-white px-5 text-[#0B131E] hover:bg-slate-100">
            Explore a track <ArrowRight aria-hidden="true" />
          </StartDiscoveryButton>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3">
          {TRACKS.map(({ title, detail, icon: Icon }) => (
            <li key={title} className="rounded-2xl border border-white/20 bg-white/5 p-5">
              <Icon className="size-6 text-[#E9B96F]" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/85">{detail}</p>
              <p className="mt-5 text-xs font-semibold tracking-wide text-[#E9B96F] uppercase">60 days · remote</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
