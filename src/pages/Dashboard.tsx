import { Flag, Users, Shield, MapPin } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { StatCard } from '../components/ui/StatCard'
import type { OpenF1Driver, OpenF1Session } from '../types/openf1'

interface DashboardProps {
  year: number
  sessions: OpenF1Session[]
  drivers: OpenF1Driver[]
}

export function Dashboard({ year, sessions, drivers }: DashboardProps) {
  const now = new Date()
  const completedCount = sessions.filter(
    (s) => new Date(s.date_start) <= now
  ).length
  const uniqueTeams = new Set(drivers.map((d) => d.team_name)).size
  const latestSession =
    sessions.filter((s) => new Date(s.date_start) <= now).at(-1) ??
    sessions[0]

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Corridas na Temporada"
          value={`${completedCount} / ${sessions.length}`}
          helperText={`Temporada ${year}`}
          icon={Flag}
        />
        <StatCard
          label="Pilotos"
          value={drivers.length}
          helperText="Dados reais OpenF1"
          icon={Users}
        />
        <StatCard
          label="Equipes"
          value={uniqueTeams}
          helperText="Construtores ativos"
          icon={Shield}
        />
        <StatCard
          label="Última / Próxima"
          value={latestSession?.country_name ?? '—'}
          helperText={latestSession?.circuit_short_name ?? 'Sem dados'}
          icon={MapPin}
        />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-0 overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-800">
            <h3 className="text-base font-semibold text-white">
              Calendário de Corridas ({year})
            </h3>
            <p className="text-xs text-[#A1A1AA] mt-0.5">
              Primeiras 8 etapas carregadas da OpenF1 API
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-800 text-xs uppercase tracking-wider text-[#A1A1AA]">
                  <th className="px-6 py-3 font-medium">Etapa</th>
                  <th className="px-6 py-3 font-medium">País</th>
                  <th className="px-6 py-3 font-medium">Circuito</th>
                  <th className="px-6 py-3 font-medium">Data</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/70">
                {sessions.slice(0, 8).map((session, idx) => (
                  <tr
                    key={session.session_key}
                    className="hover:bg-zinc-800/40 transition-colors"
                  >
                    <td className="px-6 py-3.5 font-semibold text-[#E10600]">
                      #{idx + 1}
                    </td>
                    <td className="px-6 py-3.5 text-white font-medium">
                      {session.country_name}
                    </td>
                    <td className="px-6 py-3.5 text-[#A1A1AA]">
                      {session.circuit_short_name}
                    </td>
                    <td className="px-6 py-3.5 text-xs text-zinc-300">
                      {new Date(session.date_start).toLocaleDateString('pt-BR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <h3 className="text-base font-semibold text-white mb-4">
            Grid de Pilotos ({year})
          </h3>
          <div className="space-y-2.5">
            {drivers.slice(0, 6).map((driver) => {
              const color = driver.team_colour
                ? `#${driver.team_colour}`
                : '#E10600'
              return (
                <div
                  key={driver.driver_number}
                  className="flex items-center justify-between bg-[#09090B] border border-zinc-800 rounded-xl p-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-1 h-8 rounded-full shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {driver.full_name}
                      </p>
                      <p className="text-xs text-[#A1A1AA] truncate">
                        {driver.team_name}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-zinc-400">
                    #{driver.driver_number}
                  </span>
                </div>
              )
            })}
          </div>
        </Card>
      </section>
    </div>
  )
}