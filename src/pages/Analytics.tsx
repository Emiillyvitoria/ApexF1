import { useEffect, useState } from 'react'
import {
  AlertCircle,
  Calendar,
  CloudRain,
  Database,
  Droplets,
  Layers,
  Loader2,
  RefreshCw,
  Sun,
  Thermometer,
  Timer,
  Trophy,
  Users,
  Wind,
} from 'lucide-react'
import { Card } from '../components/ui/Card'
import {
  getDriversBySession,
  getPitStopsBySession,
  getRecentSessions,
  getResultsBySession,
  getStintsBySession,
  getWeatherBySession,
} from '../services/openf1'
import type {
  OpenF1Driver,
  OpenF1PitStop,
  OpenF1PositionResult,
  OpenF1Session,
  OpenF1Stint,
  OpenF1Weather,
} from '../types/openf1'

interface AnalyticsProps {
  year: number
}

const COMPOUND_COLORS: Record<string, string> = {
  SOFT: 'bg-red-500 text-white',
  MEDIUM: 'bg-amber-400 text-zinc-950',
  HARD: 'bg-zinc-100 text-zinc-950',
  INTERMEDIATE: 'bg-emerald-500 text-zinc-950',
  WET: 'bg-blue-500 text-white',
}

export function Analytics({ year }: AnalyticsProps) {
  const [sessions, setSessions] = useState<OpenF1Session[]>([])
  const [drivers, setDrivers] = useState<OpenF1Driver[]>([])
  const [results, setResults] = useState<OpenF1PositionResult[]>([])
  const [weather, setWeather] = useState<OpenF1Weather | null>(null)
  const [pitStops, setPitStops] = useState<OpenF1PitStop[]>([])
  const [stints, setStints] = useState<OpenF1Stint[]>([])
  const [selectedSessionKey, setSelectedSessionKey] = useState<number | null>(
    null
  )
  const [loading, setLoading] = useState(true)
  const [loadingSessionData, setLoadingSessionData] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadSessions = async () => {
    try {
      setLoading(true)
      setError(null)

      const data = await getRecentSessions(year)
      setSessions(data)

      if (data.length > 0) {
        const now = new Date()
        const completed = data.filter((s) => new Date(s.date_start) <= now)
        const target =
          completed.length > 0
            ? completed[completed.length - 1]
            : data[data.length - 1]
        setSelectedSessionKey(target.session_key)
      } else {
        setSelectedSessionKey(null)
        setDrivers([])
        setResults([])
        setWeather(null)
        setPitStops([])
        setStints([])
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

    const loadSessionDetails = async () => {
      try {
        setLoadingSessionData(true)
        setError(null)

        const [driverList, resultList, weatherList, pitList, stintList] =
          await Promise.all([
            getDriversBySession(selectedSessionKey),
            getResultsBySession(selectedSessionKey),
            getWeatherBySession(selectedSessionKey),
            getPitStopsBySession(selectedSessionKey),
            getStintsBySession(selectedSessionKey),
          ])

        setDrivers(driverList)
        setResults(resultList)
        setWeather(weatherList[0] ?? null)
        setPitStops(pitList.slice(0, 6))
        setStints(stintList)
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Erro ao carregar detalhes desta sessão.'
        )
      } finally {
        setLoadingSessionData(false)
      }
    }

    loadSessionDetails()
  }, [selectedSessionKey])

  const selectedSession = sessions.find(
    (s) => s.session_key === selectedSessionKey
  )

  const driverMap = new Map<number, OpenF1Driver>()
  drivers.forEach((d) => driverMap.set(d.driver_number, d))

  const positionMap = new Map<number, number>()
  results.forEach((r) => positionMap.set(r.driver_number, r.position))

  const orderedDrivers = [...drivers].sort((a, b) => {
    const posA = positionMap.get(a.driver_number) ?? 999
    const posB = positionMap.get(b.driver_number) ?? 999
    if (posA !== posB) return posA - posB
    return a.driver_number - b.driver_number
  })

  const stintsByDriver = new Map<number, OpenF1Stint[]>()
  stints.forEach((stint) => {
    const list = stintsByDriver.get(stint.driver_number) ?? []
    list.push(stint)
    stintsByDriver.set(stint.driver_number, list)
  })

  const strategyDrivers = orderedDrivers.slice(0, 8)
  const maxPitDuration =
    pitStops.length > 0
      ? Math.max(...pitStops.map((p) => p.pit_duration ?? 0), 1)
      : 1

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
          {/* Seletor de sessão */}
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

          {loadingSessionData ? (
            <Card className="py-12 flex items-center justify-center gap-2 text-[#A1A1AA] text-sm">
              <Loader2 className="w-5 h-5 animate-spin text-[#E10600]" />
              Carregando telemetria e classificação da sessão...
            </Card>
          ) : (
            <>
              {/* Faixa de clima da sessão */}
              <Card className="p-4 grid grid-cols-2 sm:grid-cols-5 gap-3 text-sm">
                <div className="bg-[#09090B] border border-zinc-800 rounded-xl p-3">
                  <p className="text-xs text-[#A1A1AA] flex items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5 text-amber-400" />
                    Pista
                  </p>
                  <p className="text-base font-bold text-white mt-0.5">
                    {weather?.track_temperature !== null &&
                    weather?.track_temperature !== undefined
                      ? `${weather.track_temperature.toFixed(1)}°C`
                      : '—'}
                  </p>
                </div>

                <div className="bg-[#09090B] border border-zinc-800 rounded-xl p-3">
                  <p className="text-xs text-[#A1A1AA] flex items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5 text-sky-400" /> Ar
                  </p>
                  <p className="text-base font-bold text-white mt-0.5">
                    {weather?.air_temperature !== null &&
                    weather?.air_temperature !== undefined
                      ? `${weather.air_temperature.toFixed(1)}°C`
                      : '—'}
                  </p>
                </div>

                <div className="bg-[#09090B] border border-zinc-800 rounded-xl p-3">
                  <p className="text-xs text-[#A1A1AA] flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-cyan-400" />{' '}
                    Umidade
                  </p>
                  <p className="text-base font-bold text-white mt-0.5">
                    {weather?.humidity !== null &&
                    weather?.humidity !== undefined
                      ? `${weather.humidity}%`
                      : '—'}
                  </p>
                </div>

                <div className="bg-[#09090B] border border-zinc-800 rounded-xl p-3">
                  <p className="text-xs text-[#A1A1AA] flex items-center gap-1">
                    <Wind className="w-3.5 h-3.5 text-zinc-300" /> Vento
                  </p>
                  <p className="text-base font-bold text-white mt-0.5">
                    {weather?.wind_speed !== null &&
                    weather?.wind_speed !== undefined
                      ? `${weather.wind_speed} m/s`
                      : '—'}
                  </p>
                </div>

                <div className="bg-[#09090B] border border-zinc-800 rounded-xl p-3 col-span-2 sm:col-span-1">
                  <p className="text-xs text-[#A1A1AA] flex items-center gap-1">
                    {weather?.rainfall ? (
                      <CloudRain className="w-3.5 h-3.5 text-sky-400" />
                    ) : (
                      <Sun className="w-3.5 h-3.5 text-amber-400" />
                    )}
                    Chuva
                  </p>
                  <p className="text-base font-bold text-white mt-0.5">
                    {weather ? (weather.rainfall ? 'Sim' : 'Não') : '—'}
                  </p>
                </div>
              </Card>

              {/* Pit stops + Estratégia de pneus */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card className="p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <Timer className="w-5 h-5 text-[#E10600]" />
                    <h3 className="text-base font-bold text-white">
                      Pit Stops Mais Rápidos da Sessão
                    </h3>
                  </div>

                  {pitStops.length === 0 ? (
                    <p className="text-sm text-[#A1A1AA]">
                      Sem paradas registradas para esta sessão.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {pitStops.map((stop, idx) => {
                        const driver = driverMap.get(stop.driver_number)
                        const duration = stop.pit_duration ?? 0
                        const widthPct = Math.max(
                          20,
                          Math.min(100, (duration / maxPitDuration) * 100)
                        )

                        return (
                          <div
                            key={`${stop.driver_number}-${stop.lap_number}-${idx}`}
                            className="space-y-1"
                          >
                            <div className="flex items-center justify-between text-sm">
                              <span className="font-semibold text-white">
                                {idx + 1}.{' '}
                                {driver?.name_acronym ??
                                  `#${stop.driver_number}`}
                                <span className="text-xs font-normal text-[#A1A1AA] ml-2">
                                  Volta {stop.lap_number ?? '—'}
                                </span>
                              </span>
                              <span className="font-mono font-bold text-emerald-400">
                                {duration.toFixed(2)}s
                              </span>
                            </div>
                            <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#E10600] rounded-full"
                                style={{ width: `${widthPct}%` }}
                              />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </Card>

                <Card className="p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <Layers className="w-5 h-5 text-emerald-400" />
                    <h3 className="text-base font-bold text-white">
                      Estratégia de Pneus (Top 8)
                    </h3>
                  </div>

                  {stints.length === 0 ? (
                    <p className="text-sm text-[#A1A1AA]">
                      Sem dados de stints para esta sessão.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {strategyDrivers.map((driver) => {
                        const driverStints =
                          stintsByDriver.get(driver.driver_number) ?? []

                        return (
                          <div
                            key={driver.driver_number}
                            className="flex items-center gap-3"
                          >
                            <span className="w-12 text-xs font-bold text-white shrink-0">
                              {driver.name_acronym}
                            </span>
                            <div className="flex flex-1 gap-1.5 overflow-hidden">
                              {driverStints.map((stint) => {
                                const compound = (
                                  stint.compound ?? 'HARD'
                                ).toUpperCase()
                                const colorClass =
                                  COMPOUND_COLORS[compound] ??
                                  'bg-zinc-600 text-white'
                                const laps =
                                  stint.lap_start && stint.lap_end
                                    ? stint.lap_end - stint.lap_start + 1
                                    : null

                                return (
                                  <div
                                    key={`${driver.driver_number}-${stint.stint_number}`}
                                    className={`${colorClass} flex-1 min-w-[44px] rounded-md px-2 py-1 text-[11px] font-bold text-center truncate`}
                                    title={`${compound} (${laps ? `${laps} voltas` : 'N/A'})`}
                                  >
                                    {compound.slice(0, 1)}
                                    {laps ? ` • ${laps}v` : ''}
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </Card>
              </div>

              {/* Tabela de classificação da sessão */}
              <Card className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white inline-flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    Classificação & Grid da Sessão
                  </h3>
                  <span className="text-xs text-[#A1A1AA] inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" /> {orderedDrivers.length}{' '}
                    pilotos
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-zinc-800 text-xs text-[#A1A1AA]">
                        <th className="py-2.5 pr-3">Pos</th>
                        <th className="py-2.5 pr-3">Piloto</th>
                        <th className="py-2.5 pr-3">Equipe</th>
                        <th className="py-2.5 text-right">Nº</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/70">
                      {orderedDrivers.map((driver) => {
                        const pos = positionMap.get(driver.driver_number)
                        const color = driver.team_colour
                          ? `#${driver.team_colour}`
                          : '#E10600'

                        return (
                          <tr
                            key={driver.driver_number}
                            className="hover:bg-zinc-900/60"
                          >
                            <td className="py-2.5 pr-3 font-bold text-white">
                              {pos !== undefined ? `${pos}º` : '—'}
                            </td>
                            <td className="py-2.5 pr-3">
                              <div className="flex items-center gap-2.5">
                                <span
                                  className="w-1 h-5 rounded-full shrink-0"
                                  style={{ backgroundColor: color }}
                                />
                                <span className="font-semibold text-white">
                                  {driver.full_name}
                                </span>
                                <span className="text-xs text-[#A1A1AA]">
                                  {driver.name_acronym}
                                </span>
                              </div>
                            </td>
                            <td className="py-2.5 pr-3 text-[#A1A1AA]">
                              {driver.team_name}
                            </td>
                            <td className="py-2.5 text-right font-mono text-zinc-400">
                              #{driver.driver_number}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </Card>
            </>
          )}
        </>
      )}
    </div>
  )
}