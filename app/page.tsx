import { DiscoveryProvider } from '@/components/discovery-provider'
import { HeroSection } from '@/components/hero-section'
import { PillarsSection } from '@/components/pillars-section'
import { ScopeEstimatorSection } from '@/components/scope-estimator-section'
import { BitElevateSection } from '@/components/bitelevate-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavbar } from '@/components/site-navbar'

export default function Page() {
  return (
    <DiscoveryProvider>
      <SiteNavbar />
      <main id="main">
        <HeroSection />
        <PillarsSection />
        <ScopeEstimatorSection />
        <BitElevateSection />
      </main>
      <SiteFooter />
    </DiscoveryProvider>
  )
}
