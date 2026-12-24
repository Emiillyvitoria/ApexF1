import { useState } from 'react'
import { Search, Trophy, Flag } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { MOCK_ALL_DRIVERS, MOCK_ALL_TEAMS } from '../data/mockData'

export function Drivers() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTeam, setSelectedTeam] = useState('Todas')

  const teamOptions = ['Todas', ...MOCK_ALL_TEAMS.map((team) => team.name)]

  const filteredDrivers = MOCK_ALL_DRIVERS.filter((driver) => {
    const query = searchTerm.toLowerCase().trim()
    const matchesSearch =
      driver.name.toLowerCase().includes(query) ||
      driver.nationality.toLowerCase().includes(query) ||
      String(driver.number).includes(query)

    const matchesTeam =
      selectedTeam === 'Todas' || driver.team === selectedTeam

    return matchesSearch && matchesTeam
  })

  return (
    <div className="space-y-6">
      {/* Barra de busca e filtro */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Buscar por nome, número ou país (ex: BRA)..."
              className="w-full bg-[#09090B] border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E10600]/60 transition-colors"
            />
          </div>

          <select
            value={selectedTeam}
            onChange={(event) => setSelectedTeam(event.target.value)}
            aria-label="Filtrar por equipe"
            className="bg-[#09090B] border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E10600]/60 transition-colors"
          >
            {teamOptions.map((team) => (
              <option key={team} value={team}>
                {team === 'Todas' ? 'Todas as equipes' : team}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Contador de resultados */}
      <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
        <span>
          Exibindo <strong className="text-white">{filteredDrivers.length}</strong>{' '}
          piloto(s) demonstrativo(s)
        </span>
        {(searchTerm || selectedTeam !== 'Todas') && (
          <button
            onClick={() => {
              setSearchTerm('')
              setSelectedTeam('Todas')
            }}
            className="text-[#E10600] hover:underline cursor-pointer"
          >
            Limpar filtros
          </button>
        )}
      </div>

      {/* Grid de Pilotos */}
      {filteredDrivers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredDrivers.map((driver) => (
            <Card
              key={driver.id}
              className="p-5 hover:border-zinc-700 transition-colors flex flex-col justify-between gap-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="w-1.5 h-11 rounded-full"
                    style={{ backgroundColor: driver.teamColor }}
                  />
                  <div>
                    <h3 className="text-base font-bold text-white leading-tight">
                      {driver.name}
                    </h3>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">
                      {driver.team}
                    </p>
                  </div>
                </div>

                <span className="text-2xl font-black text-zinc-700">
                  #{driver.number}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-zinc-800/80 text-center">
                <div className="bg-[#09090B] rounded-lg py-2 px-1 border border-zinc-800/70">
                  <p className="text-[11px] text-[#A1A1AA]">Pontos</p>
                  <p className="text-sm font-bold text-white mt-0.5">
                    {driver.points}
                  </p>
                </div>
                <div className="bg-[#09090B] rounded-lg py-2 px-1 border border-zinc-800/70">
                  <p className="text-[11px] text-[#A1A1AA] inline-flex items-center gap-1">
                    <Trophy className="w-3 h-3 text-[#E10600]" />
                    Vitórias
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5">
                    {driver.wins}
                  </p>
                </div>
                <div className="bg-[#09090B] rounded-lg py-2 px-1 border border-zinc-800/70">
                  <p className="text-[11px] text-[#A1A1AA] inline-flex items-center gap-1">
                    <Flag className="w-3 h-3 text-zinc-400" />
                    País
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5">
                    {driver.nationality}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center py-10">
          <p className="text-sm text-white font-medium">
            Nenhum piloto encontrado.
          </p>
          <p className="text-xs text-[#A1A1AA] mt-1">
            Tente outro termo de busca ou limpe os filtros.
          </p>
        </Card>
      )}
    </div>
  )
}