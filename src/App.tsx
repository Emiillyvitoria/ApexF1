import { useState } from 'react'
import { AppLayout } from './components/layout/AppLayout'
import { Card } from './components/ui/Card'
import type { NavItem, PageId } from './types/navigation'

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

  return (
    <AppLayout
      activePage={activePage}
      onSelectPage={setActivePage}
      title={current.label}
      subtitle={current.description}
    >
      <Card>
        <h3 className="text-lg font-semibold mb-2">
          Módulo: {current.label}
        </h3>
        <p className="text-sm text-[#A1A1AA] leading-relaxed">
          {current.description} Este conteúdo será construído nas próximas
          fases do projeto ApexF1.
        </p>
      </Card>
    </AppLayout>
  )
}

export default App