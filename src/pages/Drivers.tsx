import { useState } from 'react'
import { Search, Flag } from 'lucide-react'
import { Card } from '../components/ui/Card'
import type { OpenF1Driver } from '../types/openf1'

interface DriversProps {
  drivers: OpenF1Driver[]
}

export function Drivers({ drivers }: DriversProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTeam, setSelectedTeam] = useState('Todas')

  const teams = [
    'Todas',
    ...Array.from(new Set(drivers.map((d) => d.team_name))).sort(),
  ]

  const filteredDrivers = drivers.filter((driver) => {
    const query = searchTerm.toLowerCase().trim()
    const matchesSearch =
      driver.full_name.toLowerCase().includes(query) ||
      driver.name_acronym.toLowerCase().includes(query) ||
      String(driver.driver_number).includes(query) ||
      (driver.country_code ?? '').toLowerCase().includes(query)

    const matchesTeam =
      selectedTeam === 'Todas' || driver.team_name === selectedTeam

    return matchesSearch && matchesTeam
  })

  return (
    <div className="space-y-6">
      <Card className="p-4">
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

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredDrivers.map((driver) => {
          const color = driver.team_colour
            ? `#${driver.team_colour}`
            : '#E10600'

          return (
            <Card
              key={driver.driver_number}
              className="p-5 hover:border-zinc-700 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-1.5 h-11 rounded-full shrink-0"
                    style={{ backgroundColor: color }}
                  />
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-white truncate">
                      {driver.full_name}
                    </h3>
                    <p className="text-xs text-[#A1A1AA] truncate">
                      {driver.team_name}
                    </p>
                  </div>
                </div>
                <span className="text-2xl font-black text-zinc-600">
                  #{driver.driver_number}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-zinc-800/80 text-center">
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
                    {driver.country_code ?? '—'}
                  </p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}