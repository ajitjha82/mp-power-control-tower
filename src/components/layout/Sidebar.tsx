import { NavLink } from 'react-router-dom'
import { ChevronsLeft, ChevronsRight, Search } from 'lucide-react'
import tbtgLogo from '@/assets/tbtg-logo.png'
import { NAV, type NavItem } from '@/lib/nav'
import { canSee } from '@/lib/rbac'
import { useUI } from '@/store/ui'
import { Tip } from '@/components/ui/overlays'
import { cn } from '@/lib/utils'

export function Brand({ collapsed }: { collapsed?: boolean }) {
  if (collapsed) {
    return (
      <span className="flex size-9 items-center justify-center rounded-md bg-gold-soft text-sm font-bold text-gold-ink" aria-label="PRAMAN">
        P
      </span>
    )
  }
  return (
    <div className="min-w-0 px-1.5">
      {/* TBTG logo: original artwork, proportional, never below 140 px wide. */}
      <img src={tbtgLogo} alt="TimeBiz Tech Genesis" width={148} height={60} className="block h-auto w-[148px]" />
      <p className="mt-2 truncate text-[13px] text-sidebar-muted">
        <b className="font-bold text-sidebar-foreground">PRAMAN</b> · Workforce Control Tower
      </p>
    </div>
  )
}

function Item({ item, collapsed, onNavigate }: { item: NavItem; collapsed: boolean; onNavigate?: () => void }) {
  const link = (
    <NavLink
      to={item.path}
      end={item.path === '/'}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'group relative flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          isActive && 'bg-sidebar-active font-bold text-foreground hover:bg-sidebar-active [&>svg]:text-primary',
          collapsed && 'justify-center px-0',
        )
      }
    >
      <item.icon className="size-[18px] shrink-0" strokeWidth={1.7} aria-hidden />
      {!collapsed && <span className="truncate">{item.label}</span>}
      {collapsed && <span className="sr-only">{item.label}</span>}
    </NavLink>
  )
  return collapsed ? (
    <Tip content={item.label} side="right">
      {link}
    </Tip>
  ) : (
    link
  )
}

export function SidebarNav({ collapsed = false, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  const role = useUI((s) => s.role)
  const main = NAV.filter((n) => n.group === 'main' && canSee(role, n.path))
  const admin = NAV.filter((n) => n.group === 'admin' && canSee(role, n.path))
  return (
    <nav aria-label="Primary" className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-3 scrollbar-thin">
      {main.map((n) => (
        <Item key={n.path} item={n} collapsed={collapsed} onNavigate={onNavigate} />
      ))}
      {admin.length > 0 && (
        <>
          <div className={cn('mb-1 mt-4 px-3 text-sm font-semibold text-foreground', collapsed && 'sr-only')}>Administration</div>
          {collapsed && <div className="mx-2 my-2 h-px bg-sidebar-border" />}
          {admin.map((n) => (
            <Item key={n.path} item={n} collapsed={collapsed} onNavigate={onNavigate} />
          ))}
        </>
      )}
    </nav>
  )
}

export function Sidebar() {
  const { sidebarCollapsed: collapsed, toggleSidebar, setPaletteOpen } = useUI()
  return (
    <aside
      className={cn(
        'sticky top-0 hidden h-screen shrink-0 flex-col bg-sidebar text-sidebar-foreground transition-[width] duration-200 lg:flex',
        collapsed ? 'w-[64px]' : 'w-[260px]',
      )}
    >
      <div className={cn('flex items-center px-3 pb-1 pt-5', collapsed && 'justify-center px-0')}>
        <Brand collapsed={collapsed} />
      </div>
      <div className={cn('px-3 pt-3', collapsed && 'px-2')}>
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          aria-label="Search or jump to (Ctrl+K)"
          className={cn(
            'flex h-11 w-full items-center gap-2.5 rounded-lg border bg-card px-3 text-sm text-muted-foreground hover:border-foreground',
            collapsed && 'justify-center px-0',
          )}
        >
          <Search className="size-[18px] shrink-0" strokeWidth={1.7} aria-hidden />
          {!collapsed && (
            <>
              <span className="truncate">Search or jump to</span>
              <kbd className="ml-auto rounded-md border px-1.5 py-0.5 font-mono text-[11px] font-semibold">Ctrl K</kbd>
            </>
          )}
        </button>
      </div>
      <SidebarNav collapsed={collapsed} />
      <div className="border-t border-sidebar-border p-3">
        {!collapsed && (
          <p className="mb-2 px-2 text-2xs leading-snug text-sidebar-muted">
            Prototype · fictional demo data. Not connected to any statutory portal.
          </p>
        )}
        <button
          type="button"
          onClick={toggleSidebar}
          className="flex h-8 w-full items-center justify-center gap-2 rounded-md text-xs text-sidebar-muted hover:bg-sidebar-hover hover:text-foreground"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronsRight className="size-4" /> : (<><ChevronsLeft className="size-4" /> Collapse</>)}
        </button>
      </div>
    </aside>
  )
}
