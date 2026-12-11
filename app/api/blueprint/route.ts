import { BLUEPRINT_DOMAINS, generateBlueprint, parseBlueprintInput, type Blueprint } from '@/lib/blueprint'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type BlueprintSummary = {
  projectId: string
  domain: string
  summary: string
  createdAt: string
}

const recentBlueprints: BlueprintSummary[] = [
  {
    projectId: 'CYN-2026-7A31',
    domain: 'AI agents',
    summary: 'A governed support agent connected to the CRM with human approval for account changes.',
    createdAt: '2026-12-10T09:30:00.000Z',
  },
  {
    projectId: 'CYN-2026-4D82',
    domain: 'Custom SaaS',
    summary: 'A multi-tenant operations platform with audited permissions and a staged cloud rollout.',
    createdAt: '2026-12-09T14:15:00.000Z',
  },
]

export async function GET() {
  return Response.json({ blueprints: recentBlueprints.slice(0, 10) })
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json(
      { error: 'Request body must be valid JSON.', fieldErrors: { domain: 'Submit a valid JSON request.' } },
      { status: 400 },
    )
  }

  const validation = parseBlueprintInput(body)
  if (!validation.success) {
    return Response.json(
      { error: 'Please correct the highlighted fields.', fieldErrors: validation.fieldErrors },
      { status: 400 },
    )
  }

  const blueprint: Blueprint = await generateBlueprint(validation.input)
  const domain = BLUEPRINT_DOMAINS.find(({ id }) => id === validation.input.domain)?.label ??
    validation.input.domain
  recentBlueprints.unshift({
    projectId: blueprint.projectId,
    domain,
    summary: blueprint.summary,
    createdAt: new Date().toISOString(),
  })
  recentBlueprints.length = Math.min(recentBlueprints.length, 10)

  return Response.json(blueprint)
}
