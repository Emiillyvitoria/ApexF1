import { useState } from 'react'
import { Calendar, MapPin, Trophy, Clock, CheckCircle2 } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { MOCK_RACES } from '../data/mockData'
import type { RaceStatus } from '../types/f1'

type FilterOption = 'all' | RaceStatus

export function Races() {
  const [filter, setFilter] = useState<FilterOption>('all')

  const filteredRaces = MOCK_RACES.filter((race) => {
    if (filter === 'all') return true
    return race.status === filter
  })

  const filters: { id: FilterOption; label: string }[] = [
    { id: 'all', label: 'Todas' },
    { id: 'completed', label: 'Realizadas' },
    { id: 'upcoming', label: 'Próximas' },
  ]

  return (
    <div className="space-y-6">
      {/* Filtros de status */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 bg-[#18181B] border border-zinc-800 p-1 rounded-xl">
          {filters.map((item) => {
            const isActive = filter === item.id

            return (
              <button
                key={item.id}
                onClick={() => setFilter(item.id)}
                className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#E10600] text-white'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-zinc-800/70'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <span className="text-xs text-[#A1A1AA]">
          Exibindo <strong className="text-white">{filteredRaces.length}</strong>{' '}
          etapa(s) demonstrativa(s)
        </span>
      </div>

      {/* Lista de Corridas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredRaces.map((race) => {
          const isCompleted = race.status === 'completed'

          return (
            <Card
              key={race.id}
              className="p-5 hover:border-zinc-700 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E10600]">
                    Etapa {race.round}
                  </span>
                  <h3 className="text-base font-bold text-white mt-0.5">
                    {race.name}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-1">{race.circuit}</p>
                </div>

                {isCompleted ? (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shrink-0">
                    <CheckCircle2 className="w-3 h-3" />
                    Realizada
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-zinc-800 text-[#A1A1AA] border border-zinc-700 shrink-0">
                    <Clock className="w-3 h-3" />
                    Próxima
                  </span>
                )}
              </div>

              <div className="pt-3 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A1A1AA]">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {race.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {race.date}
                  </span>
                </div>

                {race.winnerDemo && (
                  <span className="inline-flex items-center gap-1.5 text-white font-medium">
                    <Trophy className="w-3.5 h-3.5 text-[#E10600]" />
                    {race.winnerDemo}
                  </span>
                )}
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}