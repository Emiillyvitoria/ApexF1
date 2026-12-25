import { useState, type ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import type { PageId } from '../../types/navigation'

interface AppLayoutProps {
  activePage: PageId
  onSelectPage: (page: PageId) => void
  title: string
  subtitle: string
  year: number
  onChangeYear: (year: number) => void
  children: ReactNode
}

export function AppLayout({
  activePage,
  onSelectPage,
  title,
  subtitle,
  year,
  onChangeYear,
  children,
}: AppLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#09090B] text-white flex">
      <Sidebar
        activePage={activePage}
        onSelectPage={onSelectPage}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          title={title}
          subtitle={subtitle}
          year={year}
          onChangeYear={onChangeYear}
          onOpenMenu={() => setIsSidebarOpen(true)}
        />
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}