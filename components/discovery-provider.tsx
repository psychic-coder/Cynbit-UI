'use client'

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { BlueprintDomain } from '@/lib/blueprint'

type DiscoveryContextValue = {
  selectedDomain: BlueprintDomain
  setSelectedDomain: (domain: BlueprintDomain) => void
}

const DiscoveryContext = createContext<DiscoveryContextValue | null>(null)

export function DiscoveryProvider({ children }: { children: ReactNode }) {
  const [selectedDomain, setSelectedDomain] = useState<BlueprintDomain>('ai-agents')
  const value = useMemo(() => ({ selectedDomain, setSelectedDomain }), [selectedDomain])

  return <DiscoveryContext value={value}>{children}</DiscoveryContext>
}

export function useDiscovery() {
  const context = useContext(DiscoveryContext)
  if (!context) {
    throw new Error('useDiscovery must be used within a DiscoveryProvider')
  }
  return context
}
