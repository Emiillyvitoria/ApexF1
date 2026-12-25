import { useEffect, useState } from 'react'
import {
  RefreshCw,
  AlertCircle,
  Loader2,
  Database,
  Users,
  Calendar,
} from 'lucide-react'
import { Card } from '../components/ui/Card'
import { getDriversBySession, getRecentSessions } from '../services/openf1'
import type { OpenF1Driver, OpenF1Session } from '../types/openf1'

interface AnalyticsProps {
  year: number
}

export function Analytics({ year }: AnalyticsProps) {
  const [sessions, setSessions] = useState<OpenF1Session[]>([])
  const [drivers, setDrivers] = useState<OpenF1Driver[]>([])
  const [selectedSessionKey, setSelectedSessionKey] = useState<number | null>(
    null
  )
  const [loading, setLoading] = useState(true)
  const [loadingDrivers, setLoadingDrivers] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadSessions = async () => {
    try {
      setLoading(true)
      setError(null)

      const data = await getRecentSessions(year)
      setSessions(data)

      if (data.length > 0) {
        const lastRace = data[data.length - 1]
        setSelectedSessionKey(lastRace.session_key)
      } else {
        setSelectedSessionKey(null)
        setDrivers([])
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Não foi possível carregar os dados da OpenF1 API.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSessions()
  }, [year])

  useEffect(() => {
    if (!selectedSessionKey) return

    const loadDrivers = async () => {
      try {
        setLoadingDrivers(true)
        setError(null)
        const data = await getDriversBySession(selectedSessionKey)
        setDrivers(data)
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Erro ao carregar pilotos desta sessão.'
        )
      } finally {
        setLoadingDrivers(false)
      }
    }

    loadDrivers()
  }, [selectedSessionKey])

  const selectedSession = sessions.find(
    (s) => s.session_key === selectedSessionKey
  )

  return (
    <div className="space-y-6">
      {/* Banner verde dinâmico acompanhando o filtro de temporada */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-sm">
        <div className="flex items-start gap-3">
          <Database className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-zinc-200 leading-relaxed">
            <strong className="text-white">Dados reais:</strong> esta tela
            consome a{' '}
            <span className="text-emerald-400 font-medium">OpenF1 API</span>{' '}
            via FastAPI (temporada <strong>{year}</strong>).
          </p>
        </div>

        <button
          onClick={loadSessions}
          disabled={loading}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-xs font-medium text-white hover:border-zinc-500 transition-colors cursor-pointer disabled:opacity-50"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
          />
          Recarregar
        </button>
      </div>

      {error && (
        <Card className="border-[#E10600]/40 bg-[#E10600]/10 p-4 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-[#E10600] shrink-0" />
          <p className="text-sm text-zinc-100">{error}</p>
        </Card>
      )}

      {loading ? (
        <Card className="py-12 flex flex-col items-center justify-center gap-3 text-[#A1A1AA]">
          <Loader2 className="w-7 h-7 animate-spin text-[#E10600]" />
          <p className="text-sm">
            Buscando corridas reais de {year} na OpenF1 API...
          </p>
        </Card>
      ) : (
        <>
          <Card className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm">
              <Calendar className="w-4 h-4 text-[#E10600]" />
              <span className="text-[#A1A1AA]">Sessão selecionada:</span>
              <span className="font-semibold text-white">
                {selectedSession
                  ? `${selectedSession.country_name} — ${selectedSession.circuit_short_name}`
                  : 'Nenhuma'}
              </span>
            </div>

            <select
              value={selectedSessionKey ?? ''}
              onChange={(event) =>
                setSelectedSessionKey(Number(event.target.value))
              }
              aria-label="Selecionar Grande Prêmio"
              className="bg-[#09090B] border border-zinc-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-[#E10600]/60"
            >
              {sessions.map((session) => (
                <option key={session.session_key} value={session.session_key}>
                  {session.country_name} ({session.circuit_short_name})
                </option>
              ))}
            </select>
          </Card>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-white inline-flex items-center gap-2">
              <Users className="w-4 h-4 text-[#E10600]" />
              Pilotos na sessão ({drivers.length})
            </h3>

            {loadingDrivers ? (
              <Card className="py-10 flex items-center justify-center gap-2 text-[#A1A1AA] text-sm">
                <Loader2 className="w-5 h-5 animate-spin text-[#E10600]" />
                Carregando pilotos...
              </Card>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {drivers.map((driver) => {
                  const color = driver.team_colour
                    ? `#${driver.team_colour}`
                    : '#E10600'

                  return (
                    <Card
                      key={driver.driver_number}
                      className="p-4 flex items-center gap-3 hover:border-zinc-700 transition-colors"
                    >
                      <span
                        className="w-1.5 h-10 rounded-full shrink-0"
                        style={{ backgroundColor: color }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-white truncate">
                          {driver.full_name}
                        </p>
                        <p className="text-xs text-[#A1A1AA] truncate">
                          {driver.team_name}
                        </p>
                      </div>
                      <span className="text-lg font-black text-zinc-600">
                        #{driver.driver_number}
                      </span>
                    </Card>
                  )
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}