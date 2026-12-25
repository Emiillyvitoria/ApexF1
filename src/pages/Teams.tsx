import { Users } from 'lucide-react'
import { Card } from '../components/ui/Card'
import type { OpenF1Driver } from '../types/openf1'

interface TeamsProps {
  drivers: OpenF1Driver[]
}

export function Teams({ drivers }: TeamsProps) {
  const teamsMap = new Map<string, { color: string; drivers: OpenF1Driver[] }>()

  drivers.forEach((driver) => {
    const existing = teamsMap.get(driver.team_name)
    const color = driver.team_colour ? `#${driver.team_colour}` : '#E10600'
    if (existing) {
      existing.drivers.push(driver)
    } else {
      teamsMap.set(driver.team_name, { color, drivers: [driver] })
    }
  })

  const teams = Array.from(teamsMap.entries())

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {teams.map(([teamName, info]) => (
        <Card
          key={teamName}
          className="p-6 hover:border-zinc-700 transition-colors space-y-4"
        >
          <div className="flex items-center gap-3">
            <div
              className="w-2 h-10 rounded-full"
              style={{ backgroundColor: info.color }}
            />
            <h3 className="text-lg font-bold text-white">{teamName}</h3>
          </div>

          <div className="pt-3 border-t border-zinc-800">
            <p className="text-xs text-[#A1A1AA] flex items-center gap-1.5 mb-2.5">
              <Users className="w-3.5 h-3.5" /> Pilotos na sessão
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {info.drivers.map((d) => (
                <div
                  key={d.driver_number}
                  className="bg-[#09090B] border border-zinc-800 rounded-xl px-3.5 py-2 flex items-center justify-between text-sm"
                >
                  <span className="text-white font-medium truncate">
                    {d.full_name}
                  </span>
                  <span className="text-xs text-[#A1A1AA]">
                    #{d.driver_number}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}