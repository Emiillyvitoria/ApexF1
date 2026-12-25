import { Menu, Calendar } from 'lucide-react'

interface HeaderProps {
  title: string
  subtitle: string
  year: number
  onChangeYear: (year: number) => void
  onOpenMenu: () => void
}

const SEASONS = [2026, 2025, 2024, 2023]

export function Header({
  title,
  subtitle,
  year,
  onChangeYear,
  onOpenMenu,
}: HeaderProps) {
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

      <div className="flex items-center gap-2 bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-1.5">
        <Calendar className="w-3.5 h-3.5 text-[#E10600]" />
        <select
          value={year}
          onChange={(e) => onChangeYear(Number(e.target.value))}
          aria-label="Selecionar temporada"
          className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer"
        >
          {SEASONS.map((season) => (
            <option key={season} value={season} className="bg-[#18181B]">
              Temporada {season}
            </option>
          ))}
        </select>
      </div>
    </header>
  )
}