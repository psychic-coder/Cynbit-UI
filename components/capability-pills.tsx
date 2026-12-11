'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const CAPABILITIES = [
  {
    id: 'ai-automation',
    label: 'AI Automation',
    description: 'Agents and workflows that take repetitive operational work off your team.',
  },
  {
    id: 'software-dev',
    label: 'Software Dev',
    description: 'Custom web and mobile products built with typed, tested, production-ready code.',
  },
  {
    id: 'cloud-systems',
    label: 'Cloud Systems',
    description: 'Infrastructure as code, observability, and cost-aware scaling on your cloud of choice.',
  },
  {
    id: 'technical-seo',
    label: 'Technical SEO',
    description: 'Rendering, structured data, and performance fixes that make your site easy to crawl and rank.',
  },
] as const

export function CapabilityPills() {
  const [selectedId, setSelectedId] = useState<(typeof CAPABILITIES)[number]['id']>(CAPABILITIES[0].id)
  const selected = CAPABILITIES.find((capability) => capability.id === selectedId) ?? CAPABILITIES[0]

  return (
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-3">
        {CAPABILITIES.map((capability) => {
          const isSelected = capability.id === selected.id
          return (
            <button
              key={capability.id}
              type="button"
              aria-label={`Show ${capability.label} capabilities`}
              aria-pressed={isSelected}
              onClick={() => setSelectedId(capability.id)}
              className={cn(
                'min-h-11 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                isSelected
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-foreground hover:border-primary',
              )}
            >
              {capability.label}
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className="min-h-[3.25rem] text-sm leading-relaxed text-[#475569]">
        {selected.description}
      </p>
    </div>
  )
}
