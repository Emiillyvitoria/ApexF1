import { useEffect, useState } from 'react'
import { Search, Flag, Trophy, Loader2, Calendar } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { getDriversBySession, getResultsBySession } from '../services/openf1'
import type {
  OpenF1Driver,
  OpenF1PositionResult,
  OpenF1Session,
} from '../types/openf1'

interface DriversProps {
  sessions: OpenF1Session[]
  drivers: OpenF1Driver[]
}

const COUNTRY_FALLBACK_BY_ACRONYM: Record<string, string> = {
  VER: 'NED',
  PER: 'MEX',
  LAW: 'NZL',
  TSU: 'JPN',
  HAD: 'FRA',
  LIN: 'GBR',
  NOR: 'GBR',
  PIA: 'AUS',
  LEC: 'MON',
  HAM: 'GBR',
  SAI: 'ESP',
  ALB: 'THA',
  COL: 'ARG',
  RUS: 'GBR',
  ANT: 'ITA',
  ALO: 'ESP',
  STR: 'CAN',
  GAS: 'FRA',
  DOO: 'AUS',
  OCO: 'FRA',
  BEA: 'GBR',
  HUL: 'GER',
  BOR: 'BRA',
  MAG: 'DEN',
  BOT: 'FIN',
  ZHO: 'CHN',
}

function getDriverCountry(driver: OpenF1Driver): string {
  return (
    driver.country_code ||
    COUNTRY_FALLBACK_BY_ACRONYM[driver.name_acronym] ||
    '—'
  )
}

export function Drivers({ sessions, drivers: defaultDrivers }: DriversProps) {
  const [selectedSessionKey, setSelectedSessionKey] = useState<number | null>(
    null
  )
  const [sessionDrivers, setSessionDrivers] =
    useState<OpenF1Driver[]>(defaultDrivers)
  const [results, setResults] = useState<OpenF1PositionResult[]>([])
  const [loadingResults, setLoadingResults] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTeam, setSelectedTeam] = useState('Todas')

  // Seleciona automaticamente a última corrida já realizada (ou a última da lista)
  useEffect(() => {
    if (sessions.length === 0) {
      setSelectedSessionKey(null)
      setSessionDrivers(defaultDrivers)
      setResults([])
      return
    }

    const now = new Date()
    const completed = sessions.filter((s) => new Date(s.date_start) <= now)
    const initial =
      completed.length > 0
        ? completed[completed.length - 1]
        : sessions[sessions.length - 1]

    setSelectedSessionKey(initial.session_key)
  }, [sessions, defaultDrivers])

  // Busca pilotos e classificação quando o usuário troca a corrida
  useEffect(() => {
    if (!selectedSessionKey) return

    const loadStandings = async () => {
      try {
        setLoadingResults(true)
        const [driverList, resultList] = await Promise.all([
          getDriversBySession(selectedSessionKey),
          getResultsBySession(selectedSessionKey),
        ])
        setSessionDrivers(driverList)
        setResults(resultList)
      } catch {
        setResults([])
      } finally {
        setLoadingResults(false)
      }
    }

    loadStandings()
  }, [selectedSessionKey])

  // Mapa rápido: número do piloto -> posição final
  const positionMap = new Map<number, number>()
  results.forEach((r) => positionMap.set(r.driver_number, r.position))

  const teams = [
    'Todas',
    ...Array.from(new Set(sessionDrivers.map((d) => d.team_name))).sort(),
  ]

  const filteredAndSortedDrivers = sessionDrivers
    .filter((driver) => {
      const query = searchTerm.toLowerCase().trim()
      const matchesSearch =
        driver.full_name.toLowerCase().includes(query) ||
        driver.name_acronym.toLowerCase().includes(query) ||
        String(driver.driver_number).includes(query) ||
        getDriverCountry(driver).toLowerCase().includes(query)

      const matchesTeam =
        selectedTeam === 'Todas' || driver.team_name === selectedTeam

      return matchesSearch && matchesTeam
    })
    .sort((a, b) => {
      const posA = positionMap.get(a.driver_number) ?? 999
      const posB = positionMap.get(b.driver_number) ?? 999
      if (posA !== posB) return posA - posB
      return a.driver_number - b.driver_number
    })

  const getPodiumStyle = (position?: number) => {
    if (position === 1) {
      return 'bg-amber-500/15 text-amber-400 border-amber-500/40'
    }
    if (position === 2) {
      return 'bg-zinc-400/15 text-zinc-200 border-zinc-400/40'
    }
    if (position === 3) {
      return 'bg-orange-700/20 text-orange-300 border-orange-600/40'
    }
    return 'bg-zinc-800/80 text-[#A1A1AA] border-zinc-700'
  }

  return (
    <div className="space-y-6">
      {/* Seletor de corrida + busca + filtro por equipe */}
      <Card className="p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-2 text-sm text-[#A1A1AA]">
            <Calendar className="w-4 h-4 text-[#E10600]" />
            <span>Classificação por corrida:</span>
          </div>

          <select
            value={selectedSessionKey ?? ''}
            onChange={(e) => setSelectedSessionKey(Number(e.target.value))}
            aria-label="Selecionar corrida para ver classificação"
            className="bg-[#09090B] border border-zinc-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-[#E10600]/60"
          >
            {sessions.map((session) => (
              <option key={session.session_key} value={session.session_key}>
                {session.country_name} ({session.circuit_short_name})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nome, sigla (ex: VER), número ou país..."
              className="w-full bg-[#09090B] border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E10600]/60"
            />
          </div>

          <select
            value={selectedTeam}
            onChange={(e) => setSelectedTeam(e.target.value)}
            aria-label="Filtrar por equipe"
            className="bg-[#09090B] border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E10600]/60"
          >
            {teams.map((team) => (
              <option key={team} value={team}>
                {team === 'Todas' ? 'Todas as equipes' : team}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Status da classificação */}
      <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
        <span>
          {results.length > 0
            ? 'Ordenado por posição final (1º ao último)'
            : 'Sem classificação registrada para esta corrida (exibindo por número)'}
        </span>
        <span>
          <strong className="text-white">
            {filteredAndSortedDrivers.length}
          </strong>{' '}
          piloto(s)
        </span>
      </div>

      {/* Grid de Pilotos */}
      {loadingResults ? (
        <Card className="py-12 flex items-center justify-center gap-2 text-[#A1A1AA] text-sm">
          <Loader2 className="w-5 h-5 animate-spin text-[#E10600]" />
          Carregando classificação da corrida...
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredAndSortedDrivers.map((driver) => {
            const color = driver.team_colour
              ? `#${driver.team_colour}`
              : '#E10600'
            const position = positionMap.get(driver.driver_number)

            return (
              <Card
                key={driver.driver_number}
                className="p-5 hover:border-zinc-700 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {driver.headshot_url ? (
                      <img
                        src={driver.headshot_url}
                        alt={driver.full_name}
                        className="w-12 h-12 rounded-full object-cover bg-zinc-900 border-2 shrink-0"
                        style={{ borderColor: color }}
                      />
                    ) : (
                      <div
                        className="w-12 h-12 rounded-full bg-zinc-900 border-2 flex items-center justify-center text-xs font-black text-white shrink-0"
                        style={{ borderColor: color }}
                      >
                        #{driver.driver_number}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-white truncate">
                        {driver.full_name}
                      </h3>
                      <p className="text-xs text-[#A1A1AA] truncate">
                        {driver.team_name}
                      </p>
                    </div>
                  </div>

                  {position !== undefined ? (
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-sm font-bold border shrink-0 ${getPodiumStyle(
                        position
                      )}`}
                    >
                      {position === 1 && <Trophy className="w-3.5 h-3.5" />}
                      {position}º
                    </span>
                  ) : (
                    <span className="text-2xl font-black text-zinc-600">
                      #{driver.driver_number}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-zinc-800/80 text-center">
                  <div className="bg-[#09090B] rounded-lg py-2 px-1 border border-zinc-800/70">
                    <p className="text-[11px] text-[#A1A1AA]">Número</p>
                    <p className="text-sm font-bold text-white mt-0.5">
                      #{driver.driver_number}
                    </p>
                  </div>
                  <div className="bg-[#09090B] rounded-lg py-2 px-1 border border-zinc-800/70">
                    <p className="text-[11px] text-[#A1A1AA]">Sigla</p>
                    <p className="text-sm font-bold text-white mt-0.5">
                      {driver.name_acronym}
                    </p>
                  </div>
                  <div className="bg-[#09090B] rounded-lg py-2 px-1 border border-zinc-800/70">
                    <p className="text-[11px] text-[#A1A1AA] inline-flex items-center gap-1">
                      <Flag className="w-3 h-3" /> País
                    </p>
                    <p className="text-sm font-bold text-white mt-0.5">
                      {getDriverCountry(driver)}
                    </p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}