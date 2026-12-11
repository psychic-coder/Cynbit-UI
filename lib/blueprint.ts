import { randomBytes } from 'node:crypto'

export const BLUEPRINT_DOMAINS = [
  { id: 'ai-agents', label: 'AI agents', description: 'Automate work with reliable, human-governed agents.' },
  { id: 'custom-saas', label: 'Custom SaaS', description: 'Launch a secure, scalable software product.' },
  { id: 'cloud-infra', label: 'Cloud infrastructure', description: 'Build resilient, observable cloud foundations.' },
  { id: 'bitelevate-track', label: 'BitElevate track', description: 'Plan an engineering training and delivery track.' },
] as const

export const PROJECT_SCALES = [
  { id: 'mvp', label: 'MVP', description: 'Validate the core idea with a focused first release.' },
  { id: 'growth', label: 'Growth', description: 'Expand product capabilities and support more users.' },
  { id: 'enterprise', label: 'Enterprise', description: 'Meet complex security, compliance, and scale needs.' },
] as const

export const TIMELINE_URGENCIES = [
  { id: 'urgent', label: 'Urgent', description: 'Prioritize a lean, staged release.' },
  { id: 'standard', label: 'Standard', description: 'Balance delivery speed with thorough validation.' },
  { id: 'flexible', label: 'Flexible', description: 'Optimize for a deliberate, phased rollout.' },
] as const

export type BlueprintDomain = (typeof BLUEPRINT_DOMAINS)[number]['id']
export type ProjectScale = (typeof PROJECT_SCALES)[number]['id']
export type TimelineUrgency = (typeof TIMELINE_URGENCIES)[number]['id']

export type BlueprintInput = {
  domain: BlueprintDomain
  projectScale: ProjectScale
  timelineUrgency: TimelineUrgency
  coreGoal: string
  contactEmail: string
}

export type BlueprintStackItem = {
  layer: string
  tech: string
  reason: string
}

export type BlueprintSprint = {
  phase: string
  duration: string
  deliverables: string[]
}

export type BlueprintMetrics = {
  targetLatency: string
  scalabilityTier: string
  securityBaseline: string
}

export type Blueprint = {
  projectId: string
  summary: string
  recommendedStack: BlueprintStackItem[]
  sprintRoadmap: BlueprintSprint[]
  estimatedTimeline: string
  keyMetrics: BlueprintMetrics
}

export type BlueprintFieldErrors = Partial<Record<keyof BlueprintInput, string>>

type ValidationResult =
  | { success: true; input: BlueprintInput }
  | { success: false; fieldErrors: BlueprintFieldErrors }

const DOMAIN_IDS = new Set<string>(BLUEPRINT_DOMAINS.map(({ id }) => id))
const SCALE_IDS = new Set<string>(PROJECT_SCALES.map(({ id }) => id))
const URGENCY_IDS = new Set<string>(TIMELINE_URGENCIES.map(({ id }) => id))
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function parseBlueprintInput(value: unknown): ValidationResult {
  if (!isRecord(value)) {
    return {
      success: false,
      fieldErrors: { domain: 'Submit a valid JSON object with all required fields.' },
    }
  }

  const fieldErrors: BlueprintFieldErrors = {}
  const domain = typeof value.domain === 'string' ? value.domain.trim() : ''
  const projectScale = typeof value.projectScale === 'string' ? value.projectScale.trim() : ''
  const timelineUrgency = typeof value.timelineUrgency === 'string' ? value.timelineUrgency.trim() : ''
  const coreGoal = typeof value.coreGoal === 'string' ? value.coreGoal.trim() : ''
  const contactEmail = typeof value.contactEmail === 'string' ? value.contactEmail.trim() : ''

  if (!DOMAIN_IDS.has(domain)) fieldErrors.domain = 'Choose a supported project domain.'
  if (!SCALE_IDS.has(projectScale)) fieldErrors.projectScale = 'Choose a supported project scale.'
  if (!URGENCY_IDS.has(timelineUrgency)) {
    fieldErrors.timelineUrgency = 'Choose a supported timeline.'
  }
  if (coreGoal.length < 8 || coreGoal.length > 500) {
    fieldErrors.coreGoal = 'Describe your core goal in 8 to 500 characters.'
  }
  if (contactEmail.length > 254 || !EMAIL_PATTERN.test(contactEmail)) {
    fieldErrors.contactEmail = 'Enter a valid contact email address.'
  }

  if (Object.keys(fieldErrors).length > 0) return { success: false, fieldErrors }

  return {
    success: true,
    input: {
      domain: domain as BlueprintDomain,
      projectScale: projectScale as ProjectScale,
      timelineUrgency: timelineUrgency as TimelineUrgency,
      coreGoal,
      contactEmail,
    },
  }
}

const DOMAIN_ARCHITECTURES: Record<
  BlueprintDomain,
  { summary: string; stack: BlueprintStackItem[]; phases: BlueprintSprint[] }
> = {
  'ai-agents': {
    summary:
      'Build a governed AI agent platform that connects language models to your business tools with clear human oversight. Start with measurable workflows, then expand safely using evaluations and operational monitoring.',
    stack: [
      { layer: 'Application', tech: 'Next.js App Router + TypeScript', reason: 'Delivers a fast, typed product experience with server-rendered pages.' },
      { layer: 'Agent runtime', tech: 'OpenAI or Gemini API with typed tool schemas', reason: 'Keeps model actions explicit, auditable, and easy to change.' },
      { layer: 'Data', tech: 'PostgreSQL + pgvector', reason: 'Stores application records and retrieval context in a proven relational system.' },
      { layer: 'Safety', tech: 'Human approval gates + offline evaluations', reason: 'Prevents unreviewed high-impact actions and catches regressions before release.' },
      { layer: 'Observability', tech: 'OpenTelemetry + structured traces', reason: 'Connects prompts, tool calls, latency, and cost for useful debugging.' },
    ],
    phases: [
      { phase: 'Discovery and architecture', duration: '1 week', deliverables: ['Workflow map and success metrics', 'Data access and safety boundaries'] },
      { phase: 'Agent MVP and evaluation', duration: '2 weeks', deliverables: ['One end-to-end agent workflow', 'Baseline evaluation suite'] },
      { phase: 'Integrations and controls', duration: '2 weeks', deliverables: ['Typed tool integrations', 'Human approval and audit trail'] },
      { phase: 'Hardening and launch', duration: '1 week', deliverables: ['Load and failure testing', 'Runbooks and staged release'] },
    ],
  },
  'custom-saas': {
    summary:
      'Create a secure, multi-tenant SaaS foundation shaped around your core customer workflow. The architecture prioritizes tenant isolation, clear authorization, and a release path that can grow with product demand.',
    stack: [
      { layer: 'Web application', tech: 'Next.js App Router + TypeScript', reason: 'Combines fast server rendering with a consistent typed application layer.' },
      { layer: 'API', tech: 'REST endpoints with schema validation', reason: 'Makes product contracts predictable and straightforward to integrate.' },
      { layer: 'Database', tech: 'PostgreSQL with tenant-scoped access', reason: 'Provides reliable transactions and a clear multi-tenant data model.' },
      { layer: 'Identity', tech: 'Managed OIDC + server-side role checks', reason: 'Keeps authentication standards-based and authorization close to protected data.' },
      { layer: 'Delivery', tech: 'CI checks + preview deployments', reason: 'Validates changes before merge and gives stakeholders early feedback.' },
    ],
    phases: [
      { phase: 'Product discovery and data model', duration: '1 week', deliverables: ['User journeys and acceptance criteria', 'Tenant-aware data model'] },
      { phase: 'Core product workflows', duration: '2 weeks', deliverables: ['Primary user flows', 'Authentication and role-based access'] },
      { phase: 'Integrations and billing', duration: '2 weeks', deliverables: ['Priority external integrations', 'Subscription and account lifecycle'] },
      { phase: 'QA and first release', duration: '1 week', deliverables: ['Accessibility and regression checks', 'Production deployment and handover'] },
    ],
  },
  'cloud-infra': {
    summary:
      'Establish a repeatable cloud platform with infrastructure defined as code and deployment safety built into the workflow. Observability, backups, and recovery practices make reliability measurable as traffic and workloads change.',
    stack: [
      { layer: 'Infrastructure', tech: 'Terraform', reason: 'Makes environments reviewable, reproducible, and easier to recover.' },
      { layer: 'Compute', tech: 'Managed containers with autoscaling', reason: 'Scales application capacity without adding unnecessary operational overhead.' },
      { layer: 'Data services', tech: 'Managed PostgreSQL + automated backups', reason: 'Provides durable storage with a tested recovery path.' },
      { layer: 'Delivery', tech: 'CI/CD with staged rollout and rollback', reason: 'Reduces deployment risk and shortens recovery time.' },
      { layer: 'Observability', tech: 'OpenTelemetry + service-level alerts', reason: 'Links service health to actionable latency and availability signals.' },
    ],
    phases: [
      { phase: 'Current-state and target design', duration: '1 week', deliverables: ['Infrastructure inventory and risk review', 'Target architecture and cost assumptions'] },
      { phase: 'Infrastructure foundation', duration: '2 weeks', deliverables: ['Reusable infrastructure modules', 'Secure development and production environments'] },
      { phase: 'Delivery and observability', duration: '2 weeks', deliverables: ['Automated deployment pipeline', 'Dashboards, logs, and alerts'] },
      { phase: 'Recovery and handover', duration: '1 week', deliverables: ['Backup restore and rollback exercises', 'Runbooks and ownership transfer'] },
    ],
  },
  'bitelevate-track': {
    summary:
      'Shape a practical engineering track around a real product outcome, with mentorship and frequent working software. A focused curriculum combines guided delivery, code review, and measurable milestones across the team.',
    stack: [
      { layer: 'Web delivery', tech: 'React + Next.js + TypeScript', reason: 'Builds transferable skills on a modern, production-oriented web stack.' },
      { layer: 'API and services', tech: 'Node.js + REST + schema validation', reason: 'Teaches clear service boundaries and dependable data exchange.' },
      { layer: 'Data', tech: 'PostgreSQL + SQL fundamentals', reason: 'Introduces durable data modeling and practical query design.' },
      { layer: 'Engineering practice', tech: 'GitHub flow + automated checks', reason: 'Reinforces small reviews, continuous feedback, and safe collaboration.' },
      { layer: 'Quality', tech: 'Playwright + unit testing', reason: 'Builds confidence through observable, repeatable quality checks.' },
    ],
    phases: [
      { phase: 'Baseline and learning plan', duration: '1 week', deliverables: ['Skills baseline and individual goals', 'Project brief and team ways of working'] },
      { phase: 'Guided foundations', duration: '2 weeks', deliverables: ['Working UI and API foundations', 'Pairing sessions and first code reviews'] },
      { phase: 'Product delivery', duration: '3 weeks', deliverables: ['Incremental product features', 'Testing, accessibility, and deployment practice'] },
      { phase: 'Capstone and showcase', duration: '2 weeks', deliverables: ['End-to-end capstone release', 'Portfolio walkthrough and next-step plan'] },
    ],
  },
}

const TIMELINES: Record<ProjectScale, Record<TimelineUrgency, string>> = {
  mvp: { urgent: '3–4 Weeks', standard: '4–6 Weeks', flexible: '6–8 Weeks' },
  growth: { urgent: '6–8 Weeks', standard: '8–10 Weeks', flexible: '10–12 Weeks' },
  enterprise: { urgent: '10–12 Weeks', standard: '12–16 Weeks', flexible: '16–20 Weeks' },
}

const PHASE_DURATIONS: Record<ProjectScale, Record<TimelineUrgency, string[]>> = {
  mvp: {
    urgent: ['1 week', '1–2 weeks', '1 week'],
    standard: ['1 week', '2–3 weeks', '1–2 weeks'],
    flexible: ['1–2 weeks', '3–4 weeks', '2 weeks'],
  },
  growth: {
    urgent: ['1 week', '2–3 weeks', '2 weeks', '1–2 weeks'],
    standard: ['1 week', '3–4 weeks', '2–3 weeks', '2 weeks'],
    flexible: ['2 weeks', '3–4 weeks', '3 weeks', '2–3 weeks'],
  },
  enterprise: {
    urgent: ['1–2 weeks', '3 weeks', '3 weeks', '3–4 weeks'],
    standard: ['2 weeks', '3–4 weeks', '3–4 weeks', '4–6 weeks'],
    flexible: ['2–3 weeks', '4–5 weeks', '4–5 weeks', '6–7 weeks'],
  },
}

function metricsFor(scale: ProjectScale): BlueprintMetrics {
  const baseline: BlueprintMetrics = {
    targetLatency: 'p95 under 500 ms for core API requests',
    scalabilityTier: 'Production-ready, horizontally scalable foundation',
    securityBaseline: 'TLS in transit, least-privilege access, encrypted backups, and audit logging',
  }

  if (scale === 'growth') {
    return {
      targetLatency: 'p95 under 350 ms for core API requests',
      scalabilityTier: 'Growth-ready, multi-service deployment with autoscaling',
      securityBaseline: 'Baseline controls plus secret rotation, dependency scanning, and access reviews',
    }
  }
  if (scale === 'enterprise') {
    return {
      targetLatency: 'p95 under 250 ms for core API requests',
      scalabilityTier: 'Enterprise-ready, multi-zone services with tested recovery objectives',
      securityBaseline: 'Baseline controls plus SSO/RBAC, audit retention, threat modeling, and recovery tests',
    }
  }
  return baseline
}

function clonePhases(domain: BlueprintDomain, scale: ProjectScale, urgency: TimelineUrgency): BlueprintSprint[] {
  const phases = DOMAIN_ARCHITECTURES[domain].phases
  const selectedPhases = scale === 'mvp' ? [phases[0], phases[1], phases[phases.length - 1]] : phases
  return selectedPhases.map((phase, index) => ({
    ...phase,
    duration: PHASE_DURATIONS[scale][urgency][index],
    deliverables: [...phase.deliverables],
  }))
}

function estimateTimeline(input: BlueprintInput): string {
  return TIMELINES[input.projectScale][input.timelineUrgency]
}

function createProjectId(): string {
  return `CYN-${new Date().getFullYear()}-${randomBytes(2).toString('hex').toUpperCase()}`
}

function buildRuleBasedBlueprint(input: BlueprintInput): Omit<Blueprint, 'projectId'> {
  const architecture = DOMAIN_ARCHITECTURES[input.domain]
  const domainLabel = BLUEPRINT_DOMAINS.find(({ id }) => id === input.domain)?.label ?? input.domain
  const scaleLabel = PROJECT_SCALES.find(({ id }) => id === input.projectScale)?.label ?? input.projectScale
  const [overview, deliveryApproach] = architecture.summary.split('. ')
  const deliverySentence = deliveryApproach ?? 'The architecture is tailored for a clear, measurable launch.'
  const coreGoal = input.coreGoal.replace(/[.!?]+/g, ',').replace(/[,;\s]+$/g, '')
  const normalizedGoal = coreGoal.charAt(0).toLowerCase() + coreGoal.slice(1)

  return {
    summary: `${overview}. ${deliverySentence.replace(/\.$/, '')}, tailored for a ${domainLabel} project at ${scaleLabel} scale with a focus on ${normalizedGoal}.`,
    recommendedStack: architecture.stack,
    sprintRoadmap: clonePhases(input.domain, input.projectScale, input.timelineUrgency),
    estimatedTimeline: estimateTimeline(input),
    keyMetrics: metricsFor(input.projectScale),
  }
}

function readString(value: unknown, maxLength = 500): string | null {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= maxLength
    ? value.trim()
    : null
}

function parseBlueprintContent(value: unknown): Omit<Blueprint, 'projectId'> | null {
  if (!isRecord(value)) return null
  const summary = readString(value.summary, 1200)
  const estimatedTimeline = readString(value.estimatedTimeline, 100)
  if (!summary || !estimatedTimeline || !Array.isArray(value.recommendedStack) || !Array.isArray(value.sprintRoadmap)) {
    return null
  }
  if ((summary.match(/[.!?](?=\s|$)/g) ?? []).length !== 2) return null

  if (value.recommendedStack.length < 2 || value.recommendedStack.length > 8 ||
    value.sprintRoadmap.length < 2 || value.sprintRoadmap.length > 8) return null

  const recommendedStack: BlueprintStackItem[] = []
  for (const item of value.recommendedStack) {
    if (!isRecord(item)) return null
    const layer = readString(item.layer, 80)
    const tech = readString(item.tech, 160)
    const reason = readString(item.reason, 300)
    if (!layer || !tech || !reason) return null
    recommendedStack.push({ layer, tech, reason })
  }

  const sprintRoadmap: BlueprintSprint[] = []
  for (const phase of value.sprintRoadmap) {
    if (!isRecord(phase) || !Array.isArray(phase.deliverables) ||
      phase.deliverables.length < 1 || phase.deliverables.length > 8) return null
    const phaseName = readString(phase.phase, 100)
    const duration = readString(phase.duration, 80)
    const deliverables: string[] = []
    for (const item of phase.deliverables) {
      const deliverable = readString(item, 180)
      if (!deliverable) return null
      deliverables.push(deliverable)
    }
    if (!phaseName || !duration) return null
    sprintRoadmap.push({ phase: phaseName, duration, deliverables })
  }

  const metrics = value.keyMetrics
  if (!isRecord(metrics)) return null
  const targetLatency = readString(metrics.targetLatency, 180)
  const scalabilityTier = readString(metrics.scalabilityTier, 180)
  const securityBaseline = readString(metrics.securityBaseline, 240)
  if (!targetLatency || !scalabilityTier || !securityBaseline) return null

  return {
    summary,
    recommendedStack,
    sprintRoadmap,
    estimatedTimeline,
    keyMetrics: { targetLatency, scalabilityTier, securityBaseline },
  }
}

export function isBlueprintResponse(value: unknown): value is Blueprint {
  return isRecord(value) && typeof value.projectId === 'string' &&
    /^CYN-\d{4}-[A-F0-9]{4}$/.test(value.projectId) && parseBlueprintContent(value) !== null
}

function extractModelJson(text: string): unknown {
  const trimmed = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
  return JSON.parse(trimmed) as unknown
}

function modelInput(input: BlueprintInput) {
  return {
    domain: input.domain,
    projectScale: input.projectScale,
    timelineUrgency: input.timelineUrgency,
    coreGoal: input.coreGoal,
  }
}

async function requestOpenAI(input: BlueprintInput, apiKey: string): Promise<unknown> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: 'Create a practical software architecture blueprint. Return only JSON with summary (two sentences), recommendedStack (array of {layer, tech, reason}), sprintRoadmap (array of {phase, duration, deliverables: string[]}), estimatedTimeline, and keyMetrics ({targetLatency, scalabilityTier, securityBaseline}). Do not include projectId.',
        },
        { role: 'user', content: JSON.stringify(modelInput(input)) },
      ],
      temperature: 0.3,
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`OpenAI returned HTTP ${response.status}`)
  const payload: unknown = await response.json()
  if (!isRecord(payload) || !Array.isArray(payload.choices) || !isRecord(payload.choices[0])) {
    throw new Error('OpenAI returned an unexpected response shape')
  }
  const message = payload.choices[0].message
  if (!isRecord(message) || typeof message.content !== 'string') {
    throw new Error('OpenAI returned no blueprint content')
  }
  return extractModelJson(message.content)
}

async function requestGemini(input: BlueprintInput, apiKey: string): Promise<unknown> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{
            text: 'Create a practical software architecture blueprint. Return only JSON with summary (two sentences), recommendedStack (array of {layer, tech, reason}), sprintRoadmap (array of {phase, duration, deliverables: string[]}), estimatedTimeline, and keyMetrics ({targetLatency, scalabilityTier, securityBaseline}). Do not include projectId.',
          }],
        },
        contents: [{ role: 'user', parts: [{ text: JSON.stringify(modelInput(input)) }] }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.3 },
      }),
      signal: AbortSignal.timeout(8000),
    },
  )
  if (!response.ok) throw new Error(`Gemini returned HTTP ${response.status}`)
  const payload: unknown = await response.json()
  if (!isRecord(payload) || !Array.isArray(payload.candidates) || !isRecord(payload.candidates[0])) {
    throw new Error('Gemini returned an unexpected response shape')
  }
  const content = payload.candidates[0].content
  if (!isRecord(content) || !Array.isArray(content.parts) || !isRecord(content.parts[0]) ||
    typeof content.parts[0].text !== 'string') {
    throw new Error('Gemini returned no blueprint content')
  }
  return extractModelJson(content.parts[0].text)
}

export async function generateBlueprint(input: BlueprintInput): Promise<Blueprint> {
  const fallback = buildRuleBasedBlueprint(input)
  const geminiKey = process.env.GEMINI_API_KEY
  const openAIKey = process.env.OPENAI_API_KEY

  if (geminiKey || openAIKey) {
    try {
      const generated = geminiKey
        ? await requestGemini(input, geminiKey)
        : await requestOpenAI(input, openAIKey as string)
      const content = parseBlueprintContent(generated)
      if (!content) throw new Error('LLM generated a blueprint with an invalid schema')
      return { ...content, projectId: createProjectId() }
    } catch (error) {
      console.error('[blueprint] LLM generation failed; using the deterministic architecture engine.', error)
    }
  }

  return { ...fallback, projectId: createProjectId() }
}
