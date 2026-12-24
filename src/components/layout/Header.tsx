import { Menu } from 'lucide-react'

interface HeaderProps {
  title: string
  subtitle: string
  onOpenMenu: () => void
}

export function Header({ title, subtitle, onOpenMenu }: HeaderProps) {
  return (
    <header className="h-16 px-4 sm:px-6 bg-[#18181B]/80 backdrop-blur border-b border-zinc-800 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMenu}
          className="lg:hidden p-2 -ml-2 text-[#A1A1AA] hover:text-white rounded-lg hover:bg-zinc-800"
          aria-label="Abrir menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h2 className="text-base sm:text-lg font-semibold leading-tight">
            {title}
          </h2>
          <p className="text-xs text-[#A1A1AA] hidden sm:block">{subtitle}</p>
        </div>
      </div>

      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-800 text-[#A1A1AA] border border-zinc-700">
        Fase 2
      </span>
    </header>
  )
}