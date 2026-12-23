import { Activity, Gauge, Flag } from 'lucide-react'

function App() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white flex flex-col items-center justify-center p-6">
      <div className="max-w-xl w-full bg-[#18181B] border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-[#E10600]/10 border border-[#E10600]/30 rounded-xl">
            <Gauge className="w-7 h-7 text-[#E10600]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">ApexF1</h1>
            <p className="text-sm text-[#A1A1AA]">Racing Intelligence Platform</p>
          </div>
        </div>

        <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6">
          Ambiente base configurado com sucesso. React, TypeScript, Vite, Tailwind CSS e Lucide React estão prontos para o desenvolvimento dos módulos da plataforma.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <div className="flex items-center gap-3 bg-[#09090B] border border-zinc-800/80 rounded-xl p-3.5">
            <Activity className="w-5 h-5 text-[#E10600]" />
            <div>
              <p className="text-xs text-[#A1A1AA]">Fase Atual</p>
              <p className="text-sm font-medium">Fase 1 — Setup</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[#09090B] border border-zinc-800/80 rounded-xl p-3.5">
            <Flag className="w-5 h-5 text-emerald-500" />
            <div>
              <p className="text-xs text-[#A1A1AA]">Status</p>
              <p className="text-sm font-medium">Pronto para decolar</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-[#A1A1AA]">
          <span>Fonte futura: OpenF1 API</span>
          <span className="text-[#E10600] font-semibold">v0.1.0</span>
        </div>
      </div>
    </main>
  )
}

export default App