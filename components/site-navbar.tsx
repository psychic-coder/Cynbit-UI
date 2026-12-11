import { CynbitMark } from '@/components/cynbit-mark'
import { StartDiscoveryButton } from '@/components/start-discovery-button'

const NAV_LINKS = [
  { label: 'Pillars', href: '#pillars' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'BitElevate', href: '#bitelevate' },
  { label: 'AI Scope Builder', href: '#scope' },
]

export function SiteNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8FAFC]/90 backdrop-blur-md">
      <a
        href="#main"
        aria-label="Skip to main content"
        className="sr-only min-h-11 focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6">
        <a href="#company" className="flex min-h-11 items-center gap-2.5" aria-label="Cynbit Technologies home">
          <CynbitMark />
          <span className="text-sm font-semibold tracking-[0.2em]">CYNBIT</span>
        </a>

        <ul className="hidden items-center gap-5 text-sm font-medium text-[#475569] lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} aria-label={`Navigate to ${link.label}`} className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-primary">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <details className="relative lg:hidden">
          <summary className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center rounded-full border border-border px-3 text-sm font-semibold text-foreground" aria-label="Open site navigation">
            Menu
          </summary>
          <ul className="absolute top-full right-0 mt-2 grid min-w-52 rounded-xl border border-border bg-background p-2 text-sm font-medium shadow-lg">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} aria-label={`Navigate to ${link.label}`} className="flex min-h-11 items-center rounded-lg px-3 text-[#475569] hover:bg-muted hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </details>

        <StartDiscoveryButton className="min-h-11 rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-[#094349]">
          Start Discovery
        </StartDiscoveryButton>
      </nav>
    </header>
  )
}
