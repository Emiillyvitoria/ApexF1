import { useEffect, useState } from 'react'
import { Loader2, AlertCircle } from 'lucide-react'
import { AppLayout } from './components/layout/AppLayout'
import { Card } from './components/ui/Card'
import { Dashboard } from './pages/Dashboard'
import { Drivers } from './pages/Drivers'
import { Teams } from './pages/Teams'
import { Races } from './pages/Races'
import { Analytics } from './pages/Analytics'
import { getDriversBySession, getRecentSessions } from './services/openf1'
import type { NavItem, PageId } from './types/navigation'
import type { OpenF1Driver, OpenF1Session } from './types/openf1'

const PAGE_INFO: Record<PageId, NavItem> = {
  dashboard: {
    id: 'dashboard',
    label: 'Dashboard',
    description: 'Visão geral da temporada e indicadores reais.',
  },
  pilotos: {
    id: 'pilotos',
    label: 'Pilotos',
    description: 'Listagem real, números, siglas e filtro por equipe.',
  },
  equipes: {
    id: 'equipes',
    label: 'Equipes',
    description: 'Construtores e duplas de pilotos da sessão.',
  },
  corridas: {
    id: 'corridas',
    label: 'Corridas',
    description: 'Calendário de Grandes Prêmios e circuitos.',
  },
  analises: {
    id: 'analises',
    label: 'Análises',
    description: 'Seleção detalhada de sessões via OpenF1 API.',
  },
}

function App() {
  const [activePage, setActivePage] = useState<PageId>('dashboard')
  const [year, setYear] = useState<number>(2026)
  const [sessions, setSessions] = useState<OpenF1Session[]>([])
  const [drivers, setDrivers] = useState<OpenF1Driver[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadSeasonData = async () => {
      try {
        setLoading(true)
        setError(null)
        const sessionList = await getRecentSessions(year)
        setSessions(sessionList)

        if (sessionList.length > 0) {
          const latest = sessionList[sessionList.length - 1]
          const driverList = await getDriversBySession(latest.session_key)
          setDrivers(driverList)
        } else {
          setDrivers([])
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Erro ao carregar dados do backend FastAPI.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadSeasonData()
  }, [year])

  const current = PAGE_INFO[activePage]

  const renderPage = () => {
    if (error) {
      return (
        <Card className="border-[#E10600]/40 bg-[#E10600]/10 p-5 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-[#E10600] shrink-0" />
          <p className="text-sm text-zinc-100">{error}</p>
        </Card>
      )
    }

    if (loading) {
      return (
        <Card className="py-14 flex flex-col items-center justify-center gap-3 text-[#A1A1AA]">
          <Loader2 className="w-7 h-7 animate-spin text-[#E10600]" />
          <p className="text-sm">Carregando temporada {year} via FastAPI...</p>
        </Card>
      )
    }

    switch (activePage) {
      case 'dashboard':
        return <Dashboard year={year} sessions={sessions} drivers={drivers} />
      case 'pilotos':
        return <Drivers sessions={sessions} drivers={drivers} />
      case 'equipes':
        return <Teams drivers={drivers} />
      case 'corridas':
        return <Races sessions={sessions} />
      case 'analises':
        return <Analytics year={year} />
    }
  }

  return (
    <AppLayout
      activePage={activePage}
      onSelectPage={setActivePage}
      title={current.label}
      subtitle={current.description}
      year={year}
      onChangeYear={setYear}
    >
      {renderPage()}
    </AppLayout>
  )
}

export default App