import { useState } from 'react'
import { AppLayout } from './components/layout/AppLayout'
import { Card } from './components/ui/Card'
import { Dashboard } from './pages/Dashboard'
import { Drivers } from './pages/Drivers'
import { Teams } from './pages/Teams'
import type { NavItem, PageId } from './types/navigation'
import { Races } from './pages/Races'

const PAGE_INFO: Record<PageId, NavItem> = {
  dashboard: {
    id: 'dashboard',
    label: 'Dashboard',
    description: 'Visão geral da temporada e indicadores principais.',
  },
  pilotos: {
    id: 'pilotos',
    label: 'Pilotos',
    description: 'Listagem, números, nacionalidades e comparação.',
  },
  equipes: {
    id: 'equipes',
    label: 'Equipes',
    description: 'Construtores, duplas de pilotos e desempenho.',
  },
  corridas: {
    id: 'corridas',
    label: 'Corridas',
    description: 'Calendário, Grandes Prêmios e circuitos.',
  },
  analises: {
    id: 'analises',
    label: 'Análises',
    description: 'Tempos de volta, setores e gráficos comparativos.',
  },
}

function App() {
  const [activePage, setActivePage] = useState<PageId>('dashboard')
  const current = PAGE_INFO[activePage]

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />
      case 'pilotos':
        return <Drivers />
      case 'equipes':
        return <Teams />
      case 'corridas':
        return <Races />
      default:
        return (
          <Card>
            <h3 className="text-lg font-semibold mb-2">
              Módulo: {current.label}
            </h3>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              {current.description} Este conteúdo será construído nas próximas
              fases do projeto ApexF1.
            </p>
          </Card>
        )
    }
  }

  return (
    <AppLayout
      activePage={activePage}
      onSelectPage={setActivePage}
      title={current.label}
      subtitle={current.description}
    >
      {renderPage()}
    </AppLayout>
  )
}

export default App