import type {
  OpenF1Driver,
  OpenF1PositionResult,
  OpenF1Session,
} from '../types/openf1'

const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

export async function getRecentSessions(year: number): Promise<OpenF1Session[]> {
  const response = await fetch(`${API_BASE_URL}/api/v1/sessions?year=${year}`)

  if (!response.ok) {
    throw new Error(`Erro ao buscar sessões no backend: status ${response.status}`)
  }

  const data: OpenF1Session[] = await response.json()
  return data
}

export async function getDriversBySession(
  sessionKey: number
): Promise<OpenF1Driver[]> {
  const response = await fetch(
    `${API_BASE_URL}/api/v1/sessions/${sessionKey}/drivers`
  )

  if (!response.ok) {
    throw new Error(`Erro ao buscar pilotos no backend: status ${response.status}`)
  }

  const data: OpenF1Driver[] = await response.json()
  return data
}

export async function getResultsBySession(
  sessionKey: number
): Promise<OpenF1PositionResult[]> {
  const response = await fetch(
    `${API_BASE_URL}/api/v1/sessions/${sessionKey}/results`
  )

  if (!response.ok) {
    throw new Error(
      `Erro ao buscar classificação no backend: status ${response.status}`
    )
  }

  const data: OpenF1PositionResult[] = await response.json()
  return data
}
