import {
  LayoutDashboard,
  Users,
  Shield,
  Calendar,
  LineChart,
  Gauge,
  X,
} from 'lucide-react'
import type { PageId } from '../../types/navigation'

interface SidebarProps {
  activePage: PageId
  onSelectPage: (page: PageId) => void
  isOpen: boolean
  onClose: () => void
}

const MENU_ITEMS: { id: PageId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'pilotos', label: 'Pilotos', icon: Users },
  { id: 'equipes', label: 'Equipes', icon: Shield },
  { id: 'corridas', label: 'Corridas', icon: Calendar },
  { id: 'analises', label: 'Análises', icon: LineChart },
]

export function Sidebar({
  activePage,
  onSelectPage,
  isOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      {/* Fundo escuro no celular quando o menu estiver aberto */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-[#18181B] border-r border-zinc-800 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="h-16 px-6 flex items-center justify-between border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-[#E10600]/15 border border-[#E10600]/40 rounded-lg">
              <Gauge className="w-5 h-5 text-[#E10600]" />
            </div>
            <div>
              <h1 className="text-base font-bold leading-none tracking-tight">
                Apex<span className="text-[#E10600]">F1</span>
              </h1>
              <p className="text-[11px] text-[#A1A1AA] mt-0.5">
                Racing Intelligence
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="lg:hidden text-[#A1A1AA] hover:text-white"
            aria-label="Fechar menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navegação */}
        <nav className="flex-1 p-4 space-y-1.5">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activePage === item.id

            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectPage(item.id)
                  onClose()
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#E10600]/15 text-white border border-[#E10600]/40'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-zinc-800/70 border border-transparent'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? 'text-[#E10600]' : 'text-[#A1A1AA]'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Rodapé da Sidebar */}
        <div className="p-4 border-t border-zinc-800">
          <div className="bg-[#09090B] border border-zinc-800 rounded-xl p-3">
            <p className="text-[11px] text-[#A1A1AA]">Fonte de dados</p>
            <p className="text-xs font-medium text-white mt-0.5">OpenF1 API</p>
            <p className="text-[11px] text-[#E10600] mt-1">
              Modo: Dados demonstrativos
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}