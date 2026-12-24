import { Flag, Users, Shield, Timer, Info } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { StatCard } from '../components/ui/StatCard'
import {
  MOCK_LAST_RACE_RESULTS,
  MOCK_SEASON_STATS,
  MOCK_TOP_DRIVERS,
  MOCK_TOP_TEAMS,
} from '../data/mockData'

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Aviso de dados demonstrativos */}
      <div className="flex items-start gap-3 bg-[#E10600]/10 border border-[#E10600]/30 rounded-xl p-4 text-sm">
        <Info className="w-5 h-5 text-[#E10600] shrink-0 mt-0.5" />
        <p className="text-zinc-200 leading-relaxed">
          <strong className="text-white">Modo demonstrativo:</strong> os
          falta integração com a{' '}
          <span className="text-white font-medium">OpenF1 API</span>.
        </p>
      </div>

      {/* KPIs */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Corridas Disputadas"
          value={MOCK_SEASON_STATS.racesCompleted}
          helperText={MOCK_SEASON_STATS.seasonLabel}
          icon={Flag}
        />
        <StatCard
          label="Pilotos Ativos"
          value={MOCK_SEASON_STATS.activeDrivers}
          helperText="Grid demonstrativo"
          icon={Users}
        />
        <StatCard
          label="Equipes"
          value={MOCK_SEASON_STATS.totalTeams}
          helperText="Construtores simulados"
          icon={Shield}
        />
        <StatCard
          label="Volta Mais Rápida"
          value={MOCK_SEASON_STATS.fastestLapDemo}
          helperText="Último GP (fictício)"
          icon={Timer}
        />
      </section>

      {/* Grid Principal: Tabela + Destaques */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tabela dos últimos resultados */}
        <Card className="lg:col-span-2 p-0 overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-white">
                Últimos Resultados (Demo)
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-0.5">
                Top 5 da última corrida simulada
              </p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-zinc-800 text-[#A1A1AA] border border-zinc-700">
              Fictício
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-800 text-xs uppercase tracking-wider text-[#A1A1AA]">
                  <th className="px-6 py-3 font-medium">Pos</th>
                  <th className="px-6 py-3 font-medium">Piloto</th>
                  <th className="px-6 py-3 font-medium">Equipe</th>
                  <th className="px-6 py-3 font-medium">Melhor Volta</th>
                  <th className="px-6 py-3 font-medium text-right">Pts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/70">
                {MOCK_LAST_RACE_RESULTS.map((result) => (
                  <tr
                    key={result.position}
                    className="hover:bg-zinc-800/40 transition-colors"
                  >
                    <td className="px-6 py-3.5 font-semibold text-white">
                      {result.position}º
                    </td>
                    <td className="px-6 py-3.5 text-white font-medium">
                      {result.driver}
                    </td>
                    <td className="px-6 py-3.5 text-[#A1A1AA]">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: result.teamColor }}
                        />
                        {result.team}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 font-mono text-xs text-zinc-300">
                      {result.lapTime}
                    </td>
                    <td className="px-6 py-3.5 text-right font-semibold text-white">
                      +{result.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Coluna lateral: Pilotos e Equipes em destaque */}
        <div className="space-y-6">
          <Card>
            <h3 className="text-base font-semibold text-white mb-4">
              Pilotos em Destaque
            </h3>
            <div className="space-y-3">
              {MOCK_TOP_DRIVERS.map((driver) => (
                <div
                  key={driver.id}
                  className="flex items-center justify-between bg-[#09090B] border border-zinc-800 rounded-xl p-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-1 h-8 rounded-full"
                      style={{ backgroundColor: driver.teamColor }}
                    />
                    <div>
                      <p className="text-sm font-medium text-white">
                        {driver.name}{' '}
                        <span className="text-xs text-[#A1A1AA]">
                          #{driver.number}
                        </span>
                      </p>
                      <p className="text-xs text-[#A1A1AA]">{driver.team}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white">
                      {driver.points}
                    </p>
                    <p className="text-[11px] text-[#A1A1AA]">pts</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-base font-semibold text-white mb-4">
              Equipes (Construtores)
            </h3>
            <div className="space-y-3">
              {MOCK_TOP_TEAMS.map((team) => (
                <div
                  key={team.id}
                  className="flex items-center justify-between bg-[#09090B] border border-zinc-800 rounded-xl p-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: team.color }}
                    />
                    <div>
                      <p className="text-sm font-medium text-white">
                        {team.name}
                      </p>
                      <p className="text-[11px] text-[#A1A1AA]">
                        {team.drivers.join(' • ')}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-white">{team.points}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}