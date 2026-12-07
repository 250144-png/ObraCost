import { Platform } from 'react-native'

export const apiBase = process.env.EXPO_PUBLIC_API_URL ?? (Platform.OS === 'android'
  ? 'http://127.0.0.1:8020' : 'http://localhost:8020')
export const api = apiBase + '/api/v1/local'
export type Named = { id: number; name: string }
export type Rule = { id: number; concept: string; unit: string; scope: string; specification: string }
export type Workspace = { clients: Named[]; projects: Named[]; estimates: (Named & {project: string; count: number})[]; rules: Rule[] }
export type Estimate = Named & {
  project: string; client: string | null; total: string;
  items: (Named & { quantity: string; unit: string; amount: string; source: string })[];
  quotes: { id: number; version: number; total: string }[]
}
export type Suggestion = { amount: string; components: { quantity: string; rate: string; amount: string }[] }
export function money(value: string) {
  const [whole, fraction = ''] = value.split('.')
  const grouping = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  const cents = fraction.padEnd(2, '0')
  return '$' + grouping + '.' + (cents.slice(2).replace(/0/g, '') ? cents : cents.slice(0, 2))
}
export const decimal = (value: string) => value.trim().replace(',', '.')
export const humanError = (reason: unknown) => reason instanceof Error && reason.message !== 'Network request failed'
  ? reason.message : 'No se pudo conectar con el espacio local.'
export async function call<T>(path: string, body?: object): Promise<T> {
  const r = await fetch(api + path, body ? {
    method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body),
  } : undefined)
  if (!r.ok) {
    const data = await r.json().catch(() => ({}))
    throw new Error(typeof data.detail === 'string' ? data.detail : 'Revisa los datos e inténtalo de nuevo.')
  }
  return r.json() as Promise<T>
}
