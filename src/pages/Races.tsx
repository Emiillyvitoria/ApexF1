import { useState } from 'react'
import { Calendar, MapPin, CheckCircle2, Clock } from 'lucide-react'
import { Card } from '../components/ui/Card'
import type { OpenF1Session } from '../types/openf1'

interface RacesProps {
  sessions: OpenF1Session[]
}

type FilterOption = 'all' | 'completed' | 'upcoming'

export function Races({ sessions }: RacesProps) {
  const [filter, setFilter] = useState<FilterOption>('all')
  const now = new Date()

  const filteredRaces = sessions.filter((session) => {
    const isCompleted = new Date(session.date_start) <= now
    if (filter === 'completed') return isCompleted
    if (filter === 'upcoming') return !isCompleted
    return true
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 bg-[#18181B] border border-zinc-800 p-1 rounded-xl">
          {(
            [
              { id: 'all', label: 'Todas' },
              { id: 'completed', label: 'Realizadas' },
              { id: 'upcoming', label: 'Próximas' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                filter === item.id
                  ? 'bg-[#E10600] text-white'
                  : 'text-[#A1A1AA] hover:text-white hover:bg-zinc-800/70'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-[#A1A1AA]">
          <strong className="text-white">{filteredRaces.length}</strong> etapa(s)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredRaces.map((race, idx) => {
          const isCompleted = new Date(race.date_start) <= now
          return (
            <Card
              key={race.session_key}
              className="p-5 hover:border-zinc-700 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E10600]">
                    Etapa {idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-white mt-0.5">
                    GP de {race.country_name}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-1">
                    {race.circuit_short_name}
                  </p>
                </div>
                {isCompleted ? (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shrink-0">
                    <CheckCircle2 className="w-3 h-3" /> Realizada
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-zinc-800 text-[#A1A1AA] border border-zinc-700 shrink-0">
                    <Clock className="w-3 h-3" /> Próxima
                  </span>
                )}
              </div>

              <div className="pt-3 border-t border-zinc-800 flex items-center gap-4 text-xs text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {race.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(race.date_start).toLocaleDateString('pt-BR')}
                </span>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}