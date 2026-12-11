'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const PRODUCTS = [
  {
    name: 'Cynbit Studio',
    description: 'A build workspace where product, design, and engineering review AI-generated features before they ship.',
    preview: 'A guided workspace for turning product concepts into reviewable, production-ready increments.',
  },
  {
    name: 'Revio',
    description: 'Revenue operations software that connects CRM, billing, and support data into one forecast.',
    preview: 'A unified revenue view for pipeline health, recurring revenue, and customer signals.',
  },
  {
    name: 'TenantEase',
    description: 'Property management with automated renewals, maintenance routing, and payment reminders.',
    preview: 'A tenant operations dashboard for requests, renewals, payments, and property activity.',
  },
] as const

export function ProductPreviews() {
  const [selectedName, setSelectedName] = useState<(typeof PRODUCTS)[number]['name']>(PRODUCTS[0].name)
  const selected = PRODUCTS.find(({ name }) => name === selectedName) ?? PRODUCTS[0]

  return (
    <div className="grid gap-4">
      <div className="grid gap-3">
        {PRODUCTS.map((product) => {
          const isSelected = product.name === selected.name
          return (
            <button
              key={product.name}
              type="button"
              aria-label={`Preview ${product.name}`}
              aria-pressed={isSelected}
              onClick={() => setSelectedName(product.name)}
              className={cn(
                'min-h-11 rounded-2xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
                isSelected ? 'border-white/70 bg-white/15' : 'border-white/25 hover:border-white/60',
              )}
            >
              <span className="block font-semibold">{product.name}</span>
              <span className="mt-1.5 block text-[13px] leading-relaxed text-white/90">{product.description}</span>
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className="rounded-xl border border-white/25 bg-[#094349] p-4 text-sm leading-relaxed text-white">
        <span className="font-semibold">{selected.name} preview: </span>
        {selected.preview}
      </p>
    </div>
  )
}
