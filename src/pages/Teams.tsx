import { Users } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { MOCK_ALL_TEAMS } from '../data/mockData'

export function Teams() {
  const maxPoints = Math.max(...MOCK_ALL_TEAMS.map((team) => team.points))

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {MOCK_ALL_TEAMS.map((team, index) => {
          const progressWidth = Math.round((team.points / maxPoints) * 100)

          return (
            <Card
              key={team.id}
              className="p-6 hover:border-zinc-700 transition-colors space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-2 h-12 rounded-full"
                    style={{ backgroundColor: team.color }}
                  />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                      {index + 1}º no campeonato (Demo)
                    </span>
                    <h3 className="text-lg font-bold text-white">
                      {team.name}
                    </h3>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-bold text-white">{team.points}</p>
                  <p className="text-xs text-[#A1A1AA]">pontos</p>
                </div>
              </div>

              {/* Barra comparativa proporcional ao líder */}
              <div>
                <div className="flex justify-between text-[11px] text-[#A1A1AA] mb-1.5">
                  <span>Desempenho relativo ao líder</span>
                  <span>{progressWidth}%</span>
                </div>
                <div className="w-full h-2 bg-[#09090B] rounded-full overflow-hidden border border-zinc-800">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${progressWidth}%`,
                      backgroundColor: team.color,
                    }}
                  />
                </div>
              </div>

              {/* Dupla de pilotos */}
              <div className="pt-4 border-t border-zinc-800">
                <p className="text-xs text-[#A1A1AA] flex items-center gap-1.5 mb-2.5">
                  <Users className="w-3.5 h-3.5" />
                  Dupla de pilotos
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {team.drivers.map((driverName) => (
                    <div
                      key={driverName}
                      className="bg-[#09090B] border border-zinc-800 rounded-xl px-3.5 py-2 text-sm text-white font-medium"
                    >
                      {driverName}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}