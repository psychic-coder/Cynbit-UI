'use client'

import { useState } from 'react'
import { CynbitMark } from '@/components/cynbit-mark'
import { useDiscovery } from '@/components/discovery-provider'
import { cn } from '@/lib/utils'
import type { BlueprintDomain } from '@/lib/blueprint'

type OrbitSpec = { label: string; value: string }

type OrbitNode = {
  id: string
  label: string
  angle: number
  summary: string
  specs: OrbitSpec[]
  domain: BlueprintDomain
}

const ORBIT_RADIUS = 34

const ORBIT_NODES: OrbitNode[] = [
  {
    id: 'agents',
    label: 'Autonomous Agents',
    angle: -90,
    domain: 'ai-agents',
    summary: 'Agents that plan, call your internal tools, and escalate to people at defined checkpoints.',
    specs: [
      { label: 'Stack', value: 'AI SDK, typed tool schemas, Postgres' },
      { label: 'Control', value: 'Human approval required for write actions' },
      { label: 'Quality', value: 'Offline evaluations gate every release' },
    ],
  },
  {
    id: 'saas',
    label: 'Custom SaaS',
    angle: 30,
    domain: 'custom-saas',
    summary: 'Multi-tenant products with the permissions, billing, and audit trails your customers expect.',
    specs: [
      { label: 'Stack', value: 'Next.js, Postgres, server-side authorization' },
      { label: 'Delivery', value: 'Preview deployment for every pull request' },
      { label: 'Ownership', value: 'Documented architecture and handover' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud Infra',
    angle: 150,
    domain: 'cloud-infra',
    summary: 'Infrastructure as code, managed containers, and observability sized to real traffic.',
    specs: [
      { label: 'Stack', value: 'Terraform, managed containers, OpenTelemetry' },
      { label: 'Scaling', value: 'Autoscaling with cost alerts' },
      { label: 'Recovery', value: 'Tested rollbacks and backups' },
    ],
  },
  {
    id: 'efficiency',
    label: 'Efficiency 95%',
    angle: -30,
    domain: 'ai-agents',
    summary: 'Target share of routine workflow steps completed without a manual handoff.',
    specs: [
      { label: 'Metric', value: 'Steps completed without manual handoff' },
      { label: 'Target', value: '95% across agent-run workflows' },
      { label: 'Review', value: 'Measured weekly against the baseline' },
    ],
  },
]

function polarPosition(angle: number) {
  const radians = (angle * Math.PI) / 180
  return {
    left: `${50 + ORBIT_RADIUS * Math.cos(radians)}%`,
    top: `${50 + ORBIT_RADIUS * Math.sin(radians)}%`,
  }
}

export function OrbitalSystem() {
  const [selectedId, setSelectedId] = useState(ORBIT_NODES[0].id)
  const { setSelectedDomain } = useDiscovery()
  const selected = ORBIT_NODES.find((node) => node.id === selectedId) ?? ORBIT_NODES[0]

  return (
    <div className="rounded-3xl bg-surface p-6 text-surface-foreground shadow-xl sm:p-8">
      <div className="relative mx-auto aspect-square w-full max-w-md">
        <span aria-hidden="true" className="absolute inset-[4%] rounded-full border border-surface-foreground/10" />
        <span aria-hidden="true" className="absolute inset-[16%] rounded-full border border-surface-foreground/20" />

        {ORBIT_NODES.map((node) => (
          <span
            key={node.id}
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-px origin-left bg-surface-foreground/25"
            style={{ width: `${ORBIT_RADIUS}%`, transform: `rotate(${node.angle}deg)` }}
          />
        ))}

        <div className="absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background ring-8 ring-surface-foreground/10">
          <CynbitMark className="size-10" />
        </div>

        {ORBIT_NODES.map((node) => {
          const isSelected = node.id === selected.id
          return (
            <button
              key={node.id}
              type="button"
              aria-label={`Select ${node.label} and preselect it in the AI scope builder`}
              aria-pressed={isSelected}
              onClick={() => {
                setSelectedId(node.id)
                setSelectedDomain(node.domain)
              }}
              style={polarPosition(node.angle)}
              className={cn(
                'absolute -translate-x-1/2 -translate-y-1/2 flex min-h-11 items-center rounded-full border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-surface-foreground/60 sm:text-sm',
                isSelected
                  ? 'border-background bg-background text-foreground'
                  : 'border-surface-foreground/30 bg-surface text-surface-foreground hover:border-surface-foreground',
              )}
            >
              {node.label}
            </button>
          )
        })}
      </div>

      <div aria-live="polite" className="mt-8 rounded-2xl border border-surface-foreground/15 p-5">
        <h3 className="text-lg font-semibold">{selected.label}</h3>
        <p className="mt-2 text-sm leading-relaxed text-surface-foreground/80">{selected.summary}</p>
        <dl className="mt-4 grid gap-3">
          {selected.specs.map((spec) => (
            <div key={spec.label} className="grid gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
              <dt className="font-mono text-xs tracking-wider text-surface-foreground/70 uppercase">{spec.label}</dt>
              <dd className="text-sm leading-relaxed">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
