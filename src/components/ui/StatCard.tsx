import type { LucideIcon } from 'lucide-react'
import { Card } from './Card'

interface StatCardProps {
  label: string
  value: string | number
  helperText: string
  icon: LucideIcon
}

export function StatCard({
  label,
  value,
  helperText,
  icon: Icon,
}: StatCardProps) {
  return (
    <Card className="p-5 flex flex-col justify-between gap-4 hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
          {label}
        </span>
        <div className="p-2 rounded-lg bg-[#E10600]/10 border border-[#E10600]/25">
          <Icon className="w-4 h-4 text-[#E10600]" />
        </div>
      </div>

      <div>
        <p className="text-2xl font-bold tracking-tight text-white">{value}</p>
        <p className="text-xs text-[#A1A1AA] mt-1">{helperText}</p>
      </div>
    </Card>
  )
}