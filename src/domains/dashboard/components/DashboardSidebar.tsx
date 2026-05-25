import { Link } from 'react-router-dom'
import { ROUTES } from '../../../shared/constants/routes'
import { cn } from '../../../shared/utils/cn'

export type DashboardTabId = 'projects' | 'templates' | 'gallery'

const navItems: Array<{ id: DashboardTabId; label: string }> = [
  { id: 'projects', label: 'Projects' },
  { id: 'templates', label: 'Templates' },
  { id: 'gallery', label: 'Chart gallery' },
]

interface DashboardSidebarProps {
  activeTab: DashboardTabId
  onTabChange: (tab: DashboardTabId) => void
}

export function DashboardSidebar({ activeTab, onTabChange }: DashboardSidebarProps) {
  return (
    <aside className="fixed left-0 top-0 z-20 flex h-screen w-60 flex-col border-r border-border bg-white">
      <div className="flex h-16 items-center border-b border-border px-6">
        <Link className="text-xl font-black text-dark" to={ROUTES.landing}>
          MAC
        </Link>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-5">
        <p className="mb-2 px-3 text-[10px] font-black uppercase text-slate-400">Menu</p>
        <div className="flex flex-col gap-1">
          {navItems.map((item) => (
            <button
              className={cn('sidebar-item text-left', activeTab === item.id && 'active')}
              key={item.id}
              onClick={() => onTabChange(item.id)}
              type="button"
            >
              <span className="h-2 w-2 rounded-full bg-current opacity-60" />
              {item.label}
            </button>
          ))}
        </div>
        <p className="mb-2 mt-8 px-3 text-[10px] font-black uppercase text-slate-400">Settings</p>
        <button className="sidebar-item w-full text-left" type="button">
          <span className="h-2 w-2 rounded-full bg-current opacity-60" />
          Account settings
        </button>
      </nav>
      <div className="border-t border-border p-4">
        <div className="rounded-xl bg-surface p-3">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-xs font-black text-white">
              MC
            </div>
            <div>
              <p className="text-sm font-black text-dark">MAC user</p>
              <p className="text-xs font-semibold text-muted">Free Plan</p>
            </div>
          </div>
          <Link
            className="inline-flex w-full justify-center rounded-lg border border-border bg-white py-2 text-xs font-black text-muted transition hover:text-dark"
            to={ROUTES.landing}
          >
            Log out
          </Link>
        </div>
      </div>
    </aside>
  )
}
