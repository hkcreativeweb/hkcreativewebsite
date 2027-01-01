// Receives the enquiry form: checks it on the server, limits repeat sends, then passes it to Formspree.
import { audiences, budgets, email as contactEmail, services, timelines } from '@/data/contact'

/** Set FORMSPREE_ENDPOINT on the host to keep the form address out of the code. */
const ENDPOINT = process.env.FORMSPREE_ENDPOINT || 'https://formspree.io/f/mgodeynl'

const emailShape = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phoneShape = /^[+()\d\s-]{7,20}$/

// name, longest accepted length, required, extra check
const fields: [name: string, max: number, required: boolean, ok?: (v: string) => boolean][] = [
  ['name', 100, true],
  ['email', 200, true, (v) => emailShape.test(v)],
  ['business', 100, false],
  ['audience', 60, false, (v) => audiences.some(([, label]) => label === v)],
  ['phone', 20, false, (v) => phoneShape.test(v)],
  ['service', 60, true, (v) => services.some(([, label]) => label === v)],
  ['budget', 40, false, (v) => budgets.includes(v)],
  ['timeline', 40, false, (v) => timelines.includes(v)],
  ['message', 5000, true, (v) => v.length >= 20],
  ['inspired_by', 100, false],
]

// Kept in memory, so the limit applies per running server. A host firewall rule makes it site-wide.
const LIMIT = 5
const WINDOW = 10 * 60 * 1000
const recent = new Map<string, number[]>()

function tooMany(ip: string) {
  const now = Date.now()
  if (recent.size > 5000) recent.clear()
  // Forget addresses whose 10 minutes have passed
  for (const [key, sent] of recent) if (sent.every((t) => now - t >= WINDOW)) recent.delete(key)
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW)
  times.push(now)
  recent.set(ip, times)
  return times.length > LIMIT
}

function sameSite(request: Request) {
  const origin = request.headers.get('origin')
  if (!origin) return true
  try {
    return new URL(origin).host === request.headers.get('host')
  } catch {
    return false
  }
}

export async function POST(request: Request) {
  // The page's script asks for JSON; without JavaScript the browser gets a plain sentence
  const json = request.headers.get('accept')?.includes('application/json')
  const reply = (status: number) => {
    const ok = status === 200
    if (json) return Response.json({ ok }, { status })
    return new Response(ok ? 'Thank you. Your enquiry has been sent.' : `Your enquiry was not sent. Please go back and try again, or email ${contactEmail}.`, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
  }

  if (!sameSite(request)) return reply(403)
  if (Number(request.headers.get('content-length') ?? 0) > 30_000) return reply(413)
  if (tooMany(request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown')) return reply(429)

  let input: FormData
  try {
    input = await request.formData()
  } catch {
    return reply(400)
  }
  // Hidden field that people never see: if it is filled in, it is a bot. Say yes and send nothing.
  if (input.get('_gotcha')) return reply(200)

  const output = new URLSearchParams({ _subject: 'New consultation enquiry from hkcreativeweb.com' })
  for (const [name, max, required, ok] of fields) {
    const raw = input.get(name)
    let value = typeof raw === 'string' ? raw.trim() : ''
    if (name !== 'message') value = value.replace(/[\r\n]+/g, ' ')
    if (!value) {
      if (required) return reply(400)
      continue
    }
    if (value.length > max || (ok && !ok(value))) return reply(400)
    output.set(name, value)
  }

  try {
    const referer = request.headers.get('referer')
    const res = await fetch(ENDPOINT, { method: 'POST', body: output, headers: { Accept: 'application/json', ...(referer && { Referer: referer }) }, signal: AbortSignal.timeout(15000) })
    if (res.ok) return reply(200)
    // Private server log only: the status, never the visitor's details
    console.error('Enquiry not accepted by the form service:', res.status)
  } catch (error) {
    console.error('Enquiry could not reach the form service:', error instanceof Error ? error.name : 'unknown')
  }
  return reply(502)
}
