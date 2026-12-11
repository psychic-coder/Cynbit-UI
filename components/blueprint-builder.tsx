'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { ArrowDownToLine, Check, Clipboard, LoaderCircle, Sparkles } from 'lucide-react'
import { useDiscovery } from '@/components/discovery-provider'
import { Button } from '@/components/ui/button'
import {
  BLUEPRINT_DOMAINS,
  PROJECT_SCALES,
  TIMELINE_URGENCIES,
  isBlueprintResponse,
  type Blueprint,
  type BlueprintFieldErrors,
  type BlueprintInput,
} from '@/lib/blueprint'
import { cn } from '@/lib/utils'

type BlueprintSummary = {
  projectId: string
  domain: string
  summary: string
  createdAt: string
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isBlueprintSummary(value: unknown): value is BlueprintSummary {
  return isRecord(value) && typeof value.projectId === 'string' &&
    typeof value.domain === 'string' && typeof value.summary === 'string' &&
    typeof value.createdAt === 'string'
}

function markdownFor(blueprint: Blueprint): string {
  return [
    `# Architecture Blueprint ${blueprint.projectId}`,
    '',
    blueprint.summary,
    '',
    `**Estimated timeline:** ${blueprint.estimatedTimeline}`,
    '',
    '## Recommended stack',
    ...blueprint.recommendedStack.map(({ layer, tech, reason }) => `- **${layer} — ${tech}:** ${reason}`),
    '',
    '## Sprint roadmap',
    ...blueprint.sprintRoadmap.flatMap(({ phase, duration, deliverables }) => [
      `### ${phase} (${duration})`,
      ...deliverables.map((deliverable) => `- ${deliverable}`),
      '',
    ]),
    '## Key metrics',
    `- Target latency: ${blueprint.keyMetrics.targetLatency}`,
    `- Scalability: ${blueprint.keyMetrics.scalabilityTier}`,
    `- Security: ${blueprint.keyMetrics.securityBaseline}`,
  ].join('\n')
}

function BlueprintResult({ blueprint, onReset }: { blueprint: Blueprint; onReset: () => void }) {
  const [copied, setCopied] = useState(false)

  async function copyMarkdown() {
    try {
      await navigator.clipboard.writeText(markdownFor(blueprint))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Unable to copy the architecture brief.', error)
    }
  }

  function downloadSpec() {
    const blob = new Blob([JSON.stringify(blueprint, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${blueprint.projectId.toLowerCase()}-blueprint.json`
    link.setAttribute('aria-label', 'Download blueprint JSON specification')
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <article className="grid gap-8" aria-labelledby="blueprint-result-heading">
      <header className="rounded-2xl bg-surface p-6 text-surface-foreground sm:p-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-white/75 uppercase">Your architecture blueprint · {blueprint.projectId}</p>
        <h3 id="blueprint-result-heading" className="mt-3 text-2xl font-semibold sm:text-3xl">
          Ready for a technical discovery
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/85">{blueprint.summary}</p>
        <p className="mt-4 inline-flex min-h-11 items-center rounded-full border border-white/25 px-4 text-sm font-semibold">
          Estimated timeline: {blueprint.estimatedTimeline}
        </p>
      </header>

      <section aria-labelledby="blueprint-stack-heading">
        <h4 id="blueprint-stack-heading" className="text-lg font-semibold">Recommended tech stack</h4>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {blueprint.recommendedStack.map((item) => (
            <li key={`${item.layer}-${item.tech}`} className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs font-semibold tracking-wide text-primary uppercase">{item.layer}</p>
              <p className="mt-1 font-semibold">{item.tech}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.reason}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="blueprint-roadmap-heading">
        <h4 id="blueprint-roadmap-heading" className="text-lg font-semibold">Sprint-by-sprint roadmap</h4>
        <ol className="mt-4 grid gap-3">
          {blueprint.sprintRoadmap.map((sprint, index) => (
            <li key={sprint.phase} className="rounded-xl border border-border bg-card p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h5 className="font-semibold">Sprint {index + 1}: {sprint.phase}</h5>
                <span className="text-sm font-medium text-[#475569]">{sprint.duration}</span>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[#475569]">
                {sprint.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="blueprint-metrics-heading" className="rounded-xl border border-border bg-white p-5">
        <h4 id="blueprint-metrics-heading" className="text-lg font-semibold">Key metrics &amp; baseline</h4>
        <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
          <div><dt className="font-semibold">Target latency</dt><dd className="mt-1 text-[#475569]">{blueprint.keyMetrics.targetLatency}</dd></div>
          <div><dt className="font-semibold">Scalability tier</dt><dd className="mt-1 text-[#475569]">{blueprint.keyMetrics.scalabilityTier}</dd></div>
          <div><dt className="font-semibold">Security baseline</dt><dd className="mt-1 text-[#475569]">{blueprint.keyMetrics.securityBaseline}</dd></div>
        </dl>
      </section>

      <div className="flex flex-wrap gap-3">
        <Button type="button" onClick={copyMarkdown} aria-label="Copy architecture blueprint as Markdown" className="min-h-11 rounded-full px-5">
          {copied ? <Check aria-hidden="true" /> : <Clipboard aria-hidden="true" />}
          {copied ? 'Copied Markdown' : 'Copy Markdown Brief'}
        </Button>
        <Button type="button" variant="outline" onClick={downloadSpec} aria-label="Download architecture blueprint JSON" className="min-h-11 rounded-full px-5">
          <ArrowDownToLine aria-hidden="true" />
          Download JSON Spec
        </Button>
        <Button type="button" variant="ghost" onClick={onReset} aria-label="Create another architecture blueprint" className="min-h-11 rounded-full px-5">
          Start another scope
        </Button>
      </div>
    </article>
  )
}

export function BlueprintBuilder() {
  const { selectedDomain, setSelectedDomain } = useDiscovery()
  const [projectScale, setProjectScale] = useState<BlueprintInput['projectScale']>('mvp')
  const [timelineUrgency, setTimelineUrgency] = useState<BlueprintInput['timelineUrgency']>('standard')
  const [coreGoal, setCoreGoal] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [fieldErrors, setFieldErrors] = useState<BlueprintFieldErrors>({})
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [requestError, setRequestError] = useState('')
  const [recentScopes, setRecentScopes] = useState<BlueprintSummary[]>([])
  const [recentError, setRecentError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/blueprint', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Recent scopes request failed with status ${response.status}`)
        const payload: unknown = await response.json()
        if (!isRecord(payload) || !Array.isArray(payload.blueprints) ||
          !payload.blueprints.every(isBlueprintSummary)) throw new Error('Recent scopes response was invalid')
        setRecentScopes(payload.blueprints)
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setRecentError('Recent scopes are temporarily unavailable.')
        console.error('Unable to load recent blueprints.', error)
      })
    return () => controller.abort()
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFieldErrors({})
    setRequestError('')
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: selectedDomain, projectScale, timelineUrgency, coreGoal, contactEmail }),
      })
      const payload: unknown = await response.json()
      if (!response.ok) {
        const errors = isRecord(payload) && isRecord(payload.fieldErrors) ? payload.fieldErrors : {}
        const parsedErrors: BlueprintFieldErrors = {}
        for (const key of ['domain', 'projectScale', 'timelineUrgency', 'coreGoal', 'contactEmail'] as const) {
          if (typeof errors[key] === 'string') parsedErrors[key] = errors[key]
        }
        setFieldErrors(parsedErrors)
        setRequestError(isRecord(payload) && typeof payload.error === 'string' ? payload.error : 'Please review your details and try again.')
        return
      }
      if (!isBlueprintResponse(payload)) throw new Error('Blueprint response was invalid')
      setBlueprint(payload)
      setRecentScopes((current) => [{
        projectId: payload.projectId,
        domain: BLUEPRINT_DOMAINS.find(({ id }) => id === selectedDomain)?.label ?? selectedDomain,
        summary: payload.summary,
        createdAt: new Date().toISOString(),
      }, ...current].slice(0, 10))
    } catch (error) {
      setRequestError('We could not generate your blueprint. Please try again.')
      console.error('Blueprint request failed.', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (blueprint) return <BlueprintResult blueprint={blueprint} onReset={() => setBlueprint(null)} />

  return (
    <div className="grid gap-10">
      <form onSubmit={handleSubmit} noValidate className="grid gap-7">
        <fieldset className="grid gap-3">
          <legend className="text-lg font-semibold">1. Choose your project domain</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {BLUEPRINT_DOMAINS.map((domain) => {
              const isSelected = selectedDomain === domain.id
              return (
                <label key={domain.id} className={cn(
                  'flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-primary/30',
                  isSelected ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border hover:border-primary/60',
                )}>
                  <input
                    type="radio"
                    name="domain"
                    value={domain.id}
                    checked={isSelected}
                    onChange={() => setSelectedDomain(domain.id)}
                    className="mt-1 accent-[#0D5C63]"
                  />
                  <span>
                    <span className="block font-semibold">{domain.label}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#475569]">{domain.description}</span>
                  </span>
                </label>
              )
            })}
          </div>
          {fieldErrors.domain && <p className="text-sm text-red-800">{fieldErrors.domain}</p>}
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid min-h-11 gap-2 text-sm font-semibold">
            <span>2. Project scale</span>
            <select value={projectScale} onChange={(event) => {
              const nextScale = PROJECT_SCALES.find(({ id }) => id === event.target.value)?.id
              if (nextScale) setProjectScale(nextScale)
            }} aria-invalid={Boolean(fieldErrors.projectScale)} className="min-h-11 rounded-lg border border-border bg-white px-3 font-normal focus-visible:outline-2 focus-visible:outline-primary">
              {PROJECT_SCALES.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
            </select>
            {fieldErrors.projectScale && <span className="font-normal text-red-800">{fieldErrors.projectScale}</span>}
          </label>
          <label className="grid min-h-11 gap-2 text-sm font-semibold">
            <span>3. Timeline urgency</span>
            <select value={timelineUrgency} onChange={(event) => {
              const nextUrgency = TIMELINE_URGENCIES.find(({ id }) => id === event.target.value)?.id
              if (nextUrgency) setTimelineUrgency(nextUrgency)
            }} aria-invalid={Boolean(fieldErrors.timelineUrgency)} className="min-h-11 rounded-lg border border-border bg-white px-3 font-normal focus-visible:outline-2 focus-visible:outline-primary">
              {TIMELINE_URGENCIES.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
            </select>
            {fieldErrors.timelineUrgency && <span className="font-normal text-red-800">{fieldErrors.timelineUrgency}</span>}
          </label>
        </div>

        <label className="grid gap-2 text-sm font-semibold">
          <span>4. What is the core goal?</span>
          <textarea
            required
            minLength={8}
            maxLength={500}
            rows={3}
            value={coreGoal}
            onChange={(event) => setCoreGoal(event.target.value)}
            placeholder="Describe the outcome you want this project to achieve"
            aria-invalid={Boolean(fieldErrors.coreGoal)}
            aria-describedby={fieldErrors.coreGoal ? 'core-goal-error' : undefined}
            className="rounded-lg border border-border bg-white px-3 py-3 font-normal leading-relaxed focus-visible:outline-2 focus-visible:outline-primary"
          />
          {fieldErrors.coreGoal && <span id="core-goal-error" className="font-normal text-red-800">{fieldErrors.coreGoal}</span>}
        </label>

        <label className="grid gap-2 text-sm font-semibold">
          <span>5. Work email</span>
          <input
            required
            type="email"
            maxLength={254}
            autoComplete="email"
            value={contactEmail}
            onChange={(event) => setContactEmail(event.target.value)}
            placeholder="you@company.com"
            aria-invalid={Boolean(fieldErrors.contactEmail)}
            aria-describedby={fieldErrors.contactEmail ? 'contact-email-error' : undefined}
            className="min-h-11 rounded-lg border border-border bg-white px-3 font-normal focus-visible:outline-2 focus-visible:outline-primary"
          />
          {fieldErrors.contactEmail && <span id="contact-email-error" className="font-normal text-red-800">{fieldErrors.contactEmail}</span>}
        </label>

        {requestError && <p role="alert" className="rounded-lg border border-red-800/30 bg-red-50 p-3 text-sm text-red-900">{requestError}</p>}

        <div aria-live="polite">
          {isSubmitting && (
            <div className="grid gap-3 rounded-xl border border-border bg-white p-4" aria-label="Generating your architecture blueprint">
              <p className="flex items-center gap-2 text-sm font-semibold"><LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Building your architecture blueprint…</p>
              <span className="h-3 animate-pulse rounded bg-slate-200" />
              <span className="h-3 w-4/5 animate-pulse rounded bg-slate-200" />
              <span className="h-3 w-3/5 animate-pulse rounded bg-slate-200" />
            </div>
          )}
        </div>
        <Button type="submit" disabled={isSubmitting} aria-label="Generate your tailored architecture blueprint" className="min-h-11 justify-self-start rounded-full px-6">
          <Sparkles aria-hidden="true" />
          {isSubmitting ? 'Generating blueprint' : 'Generate architecture blueprint'}
        </Button>
      </form>

      <section aria-labelledby="recent-scopes-heading" className="border-t border-border pt-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 id="recent-scopes-heading" className="text-lg font-semibold">Recent scopes</h3>
          <p className="text-xs font-medium text-[#475569]">Live from the blueprint API</p>
        </div>
        {recentError ? (
          <p className="mt-3 text-sm text-[#475569]">{recentError}</p>
        ) : recentScopes.length ? (
          <ul className="mt-4 grid gap-3">
            {recentScopes.slice(0, 3).map((scope) => (
              <li key={scope.projectId} className="rounded-xl border border-border bg-white p-4">
                <p className="text-xs font-semibold text-primary">{scope.domain} · {scope.projectId}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#475569]">{scope.summary}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-[#475569]">Loading recent project scopes…</p>
        )}
      </section>
    </div>
  )
}
