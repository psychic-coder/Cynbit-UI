import { ArrowRight } from 'lucide-react'
import { CynbitMark } from '@/components/cynbit-mark'
import { StartDiscoveryButton } from '@/components/start-discovery-button'

const FOOTER_LINKS = [
  { label: 'Pillars', href: '#pillars' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'BitElevate', href: '#bitelevate' },
  { label: 'AI Scope Builder', href: '#scope' },
]

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold text-balance sm:text-4xl">
            Ready to scope your next build?
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Start a discovery session and get a recommended stack, timeline, and brief in a few minutes.
          </p>
        </div>
        <StartDiscoveryButton size="lg" className="min-h-11 rounded-full px-6 text-base">
          Start discovery
          <ArrowRight />
        </StartDiscoveryButton>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <CynbitMark className="size-6" />
            <span className="font-semibold tracking-[0.2em] text-foreground">CYNBIT</span>
            <span>© 2026 Cynbit Technologies</span>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a key={link.href} href={link.href} aria-label={`Navigate to ${link.label}`} className="inline-flex min-h-11 items-center transition-colors hover:text-primary">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
