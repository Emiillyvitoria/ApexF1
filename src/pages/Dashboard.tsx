import { useEffect, useState } from 'react'
import {
  Calendar,
  CloudRain,
  Droplets,
  Flag,
  Layers,
  Loader2,
  Sun,
  Thermometer,
  Timer,
  Trophy,
  Users,
  Wind,
} from 'lucide-react'
import { Card } from '../components/ui/Card'
import {
  getPitStopsBySession,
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

interface DashboardProps {
  year: number
  sessions: OpenF1Session[]
  drivers: OpenF1Driver[]
}

const COMPOUND_COLORS: Record<string, string> = {
  SOFT: 'bg-red-500 text-white',
  MEDIUM: 'bg-amber-400 text-zinc-950',
  HARD: 'bg-zinc-100 text-zinc-950',
  INTERMEDIATE: 'bg-emerald-500 text-zinc-950',
  WET: 'bg-blue-500 text-white',
}

export function Dashboard({ year, sessions, drivers }: DashboardProps) {
  const [results, setResults] = useState<OpenF1PositionResult[]>([])
  const [weather, setWeather] = useState<OpenF1Weather | null>(null)
  const [pitStops, setPitStops] = useState<OpenF1PitStop[]>([])
  const [stints, setStints] = useState<OpenF1Stint[]>([])
  const [loadingInsights, setLoadingInsights] = useState(false)

  // Seleciona a última corrida já realizada (ou a última da lista)
  const now = new Date()
  const completed = sessions.filter((s) => new Date(s.date_start) <= now)
  const latestSession =
    completed.length > 0
      ? completed[completed.length - 1]
      : sessions[sessions.length - 1]

  const driverMap = new Map<number, OpenF1Driver>()
  drivers.forEach((d) => driverMap.set(d.driver_number, d))

  const teamCount = new Set(drivers.map((d) => d.team_name)).size

  useEffect(() => {
    if (!latestSession) return

    const loadDashboardInsights = async () => {
      try {
        setLoadingInsights(true)
        const [resList, weatherList, pitList, stintList] = await Promise.all([
          getResultsBySession(latestSession.session_key),
          getWeatherBySession(latestSession.session_key),
          getPitStopsBySession(latestSession.session_key),
          getStintsBySession(latestSession.session_key),
        ])

        setResults(resList)
        setWeather(weatherList[0] ?? null)
        setPitStops(pitList.slice(0, 5))
        setStints(stintList)
      } finally {
        setLoadingInsights(false)
      }
    }

    loadDashboardInsights()
  }, [latestSession?.session_key])

  const podium = results.slice(0, 3)

  // Agrupa os stints por piloto (mostra os 6 primeiros da corrida)
  const stintsByDriver = new Map<number, OpenF1Stint[]>()
  stints.forEach((stint) => {
    const list = stintsByDriver.get(stint.driver_number) ?? []
    list.push(stint)
    stintsByDriver.set(stint.driver_number, list)
  })

  const topDriversForStrategy =
    results.length > 0
      ? results.slice(0, 6).map((r) => r.driver_number)
      : drivers.slice(0, 6).map((d) => d.driver_number)

  const maxPitDuration =
    pitStops.length > 0
      ? Math.max(...pitStops.map((p) => p.pit_duration ?? 0), 1)
      : 1

  return (
    <div className="space-y-6">
      {/* Cabeçalho de destaque da última corrida */}
      {latestSession && (
        <Card className="p-5 bg-gradient-to-r from-[#E10600]/15 via-zinc-900 to-zinc-900 border-[#E10600]/30 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E10600]">
              Destaque da Temporada {year}
            </p>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
              {latestSession.country_name} — {latestSession.circuit_short_name}
            </h2>
            <p className="text-sm text-[#A1A1AA] mt-0.5">
              {latestSession.location} •{' '}
              {new Date(latestSession.date_start).toLocaleDateString('pt-BR')}
            </p>
          </div>
          {loadingInsights && (
            <div className="inline-flex items-center gap-2 text-xs text-[#A1A1AA]">
              <Loader2 className="w-4 h-4 animate-spin text-[#E10600]" />
              Atualizando telemetria...
            </div>
          )}
        </Card>
      )}

      {/* 4 KPIs Principais */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card className="p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#A1A1AA]">Corridas ({year})</p>
            <p className="text-2xl font-black text-white mt-1">
              {sessions.length}
            </p>
          </div>
          <Calendar className="w-7 h-7 text-[#E10600]" />
        </Card>

        <Card className="p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#A1A1AA]">Pilotos na Sessão</p>
            <p className="text-2xl font-black text-white mt-1">
              {drivers.length}
            </p>
          </div>
          <Users className="w-7 h-7 text-sky-400" />
        </Card>

        <Card className="p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#A1A1AA]">Equipes</p>
            <p className="text-2xl font-black text-white mt-1">{teamCount}</p>
          </div>
          <Flag className="w-7 h-7 text-emerald-400" />
        </Card>

        <Card className="p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#A1A1AA]">Temp. da Pista</p>
            <p className="text-2xl font-black text-white mt-1">
              {weather?.track_temperature !== null &&
              weather?.track_temperature !== undefined
                ? `${weather.track_temperature.toFixed(1)}°C`
                : '—'}
            </p>
          </div>
          <Thermometer className="w-7 h-7 text-amber-400" />
        </Card>
      </div>

      {/* Pódio + Clima */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5 lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">
              Pódio da Última Corrida
            </h3>
          </div>

          {podium.length === 0 ? (
            <p className="text-sm text-[#A1A1AA]">
              Ainda não há resultado registrado para esta corrida.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {podium.map((entry) => {
                const driver = driverMap.get(entry.driver_number)
                const color = driver?.team_colour
                  ? `#${driver.team_colour}`
                  : '#E10600'
                const badge =
                  entry.position === 1
                    ? 'text-amber-400 border-amber-500/40 bg-amber-500/10'
                    : entry.position === 2
                    ? 'text-zinc-200 border-zinc-400/40 bg-zinc-400/10'
                    : 'text-orange-300 border-orange-500/40 bg-orange-500/10'

                return (
                  <div
                    key={entry.driver_number}
                    className="bg-[#09090B] border border-zinc-800 rounded-xl p-4 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-md border ${badge}`}
                      >
                        {entry.position}º Lugar
                      </span>
                      <span className="text-xs font-bold text-zinc-500">
                        #{entry.driver_number}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 mt-1">
                      <span
                        className="w-1 h-8 rounded-full shrink-0"
                        style={{ backgroundColor: color }}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white truncate">
                          {driver?.full_name ?? `Piloto #${entry.driver_number}`}
                        </p>
                        <p className="text-xs text-[#A1A1AA] truncate">
                          {driver?.team_name ?? '—'}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Card>

        <Card className="p-5 space-y-4">
          <div className="flex items-center gap-2">
            {weather?.rainfall ? (
              <CloudRain className="w-5 h-5 text-sky-400" />
            ) : (
              <Sun className="w-5 h-5 text-amber-400" />
            )}
            <h3 className="text-base font-bold text-white">Clima na Pista</h3>
          </div>

          {!weather ? (
            <p className="text-sm text-[#A1A1AA]">
              Sem dados meteorológicos para esta sessão.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-[#09090B] border border-zinc-800 rounded-xl p-3">
                <p className="text-xs text-[#A1A1AA] flex items-center gap-1">
                  <Thermometer className="w-3.5 h-3.5" /> Ar
                </p>
                <p className="text-lg font-bold text-white mt-0.5">
                  {weather.air_temperature ?? '—'}°C
                </p>
              </div>
              <div className="bg-[#09090B] border border-zinc-800 rounded-xl p-3">
                <p className="text-xs text-[#A1A1AA] flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5" /> Umidade
                </p>
                <p className="text-lg font-bold text-white mt-0.5">
                  {weather.humidity ?? '—'}%
                </p>
              </div>
              <div className="bg-[#09090B] border border-zinc-800 rounded-xl p-3">
                <p className="text-xs text-[#A1A1AA] flex items-center gap-1">
                  <Wind className="w-3.5 h-3.5" /> Vento
                </p>
                <p className="text-lg font-bold text-white mt-0.5">
                  {weather.wind_speed ?? '—'} m/s
                </p>
              </div>
              <div className="bg-[#09090B] border border-zinc-800 rounded-xl p-3">
                <p className="text-xs text-[#A1A1AA] flex items-center gap-1">
                  <CloudRain className="w-3.5 h-3.5" /> Chuva
                </p>
                <p className="text-lg font-bold text-white mt-0.5">
                  {weather.rainfall ? 'Sim' : 'Não'}
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Top 5 Pit Stops + Estratégia de Pneus */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Timer className="w-5 h-5 text-[#E10600]" />
            <h3 className="text-base font-bold text-white">
              Top 5 Pit Stops Mais Rápidos
            </h3>
          </div>

          {pitStops.length === 0 ? (
            <p className="text-sm text-[#A1A1AA]">
              Nenhum pit stop registrado nesta sessão.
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
                    className="space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-white">
                        {idx + 1}. {driver?.name_acronym ?? `#${stop.driver_number}`}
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
              Estratégia de Pneus (Top 6)
            </h3>
          </div>

          {stints.length === 0 ? (
            <p className="text-sm text-[#A1A1AA]">
              Sem dados de estratégia de pneus para esta sessão.
            </p>
          ) : (
            <div className="space-y-3">
              {topDriversForStrategy.map((driverNum) => {
                const driver = driverMap.get(driverNum)
                const driverStints = stintsByDriver.get(driverNum) ?? []

                return (
                  <div key={driverNum} className="flex items-center gap-3">
                    <span className="w-12 text-xs font-bold text-white shrink-0">
                      {driver?.name_acronym ?? `#${driverNum}`}
                    </span>
                    <div className="flex flex-1 gap-1.5 overflow-hidden">
                      {driverStints.map((stint) => {
                        const compound = (stint.compound ?? 'HARD').toUpperCase()
                        const colorClass =
                          COMPOUND_COLORS[compound] ??
                          'bg-zinc-600 text-white'
                        const laps =
                          stint.lap_start && stint.lap_end
                            ? stint.lap_end - stint.lap_start + 1
                            : null

                        return (
                          <div
                            key={`${driverNum}-${stint.stint_number}`}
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

              {/* Legenda */}
              <div className="flex flex-wrap gap-3 pt-2 border-t border-zinc-800 text-[11px] text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Soft
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Medium
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-100" /> Hard
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Inter
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Wet
                </span>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}