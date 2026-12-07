const configuredLocalApi = import.meta.env.VITE_API_URL
const isLoopbackApi = (value: string) => {
  try {
    const hostname = new URL(value).hostname
    return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1'
  } catch {
    return false
  }
}
export const LOCAL_API_AVAILABLE = import.meta.env.DEV || Boolean(
  configuredLocalApi && !isLoopbackApi(configuredLocalApi),
)
export const API = configuredLocalApi || 'http://127.0.0.1:8020'
const defaultCloudApi = import.meta.env.PROD
  ? 'https://obracost.chispareto.tech'
  : 'https://obracost-api.obracost.workers.dev'
export const CLOUD_API = import.meta.env.VITE_CLOUD_API_URL || defaultCloudApi
export const root = '/api/v1/local'
export type Named = { id: number; name: string }
export type EstimateSummary = Named & { project: string; project_id: number; count: number }
export type Rule = {
  id: number; concept: string; unit: string; scope: string; specification: string;
  tiers: { upper: string | null; rate: string }[]
}
export type WorkspaceData = {
  clients: Named[]; projects: (Named & { client: string | null })[];
  estimates: EstimateSummary[]; rules: Rule[]; concepts: Record<string, string[]>
}
export type Suggestion = {
  amount: string; unit_price: string;
  components: { quantity: string; rate: string; amount: string }[]
}
export type Estimate = Named & {
  project: string; client: string | null; total: string; subtotal: string;
  discount: string; overhead: string; tax: string;
  adjustments: { discount: string; overhead: string; tax: string };
  terms: { issuer: string; valid_until: string | null; conditions: string };
  items: (Named & { quantity: string; unit: string; unit_price: string; amount: string; source: string; detail: Suggestion | null })[];
  quotes: { id: number; version: number; total: string; created_at: string }[]
}
export function money(value: string) {
  const [whole, fraction = ''] = value.split('.')
  const grouping = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  const cents = fraction.padEnd(2, '0')
  return '$' + grouping + '.' + (cents.slice(2).replace(/0/g, '') ? cents : cents.slice(0, 2))
}
export const decimal = (value: string) => value.trim().replace(',', '.')
export async function request<T>(path: string, options?: { method: 'POST' | 'DELETE'; body?: object }): Promise<T> {
  if (!LOCAL_API_AVAILABLE) throw new Error('El módulo local de presupuestos no está disponible en este despliegue.')
  const response = await fetch(API + root + path, {
    ...options, headers: options?.body ? { 'Content-Type': 'application/json' } : undefined,
    body: options?.body ? JSON.stringify(options.body) : undefined,
  })
  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(typeof body.detail === 'string' ? body.detail : 'Revisa los campos e inténtalo de nuevo.')
  }
  return response.status === 204 ? undefined as T : response.json() as Promise<T>
}
