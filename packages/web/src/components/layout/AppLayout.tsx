import { Outlet, NavLink, useLocation } from 'react-router-dom';
import {
  LayoutGrid,
  ClipboardCheck,
  Lightbulb,
  Kanban,
  BarChart3,
  Zap,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/utils';

interface NavItem {
  to: string;
  label: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/sectores',    label: 'Sectores',    icon: <LayoutGrid size={20} /> },
  { to: '/diagnostico', label: 'Diagnóstico', icon: <ClipboardCheck size={20} /> },
  { to: '/soluciones',  label: 'Soluciones',  icon: <Lightbulb size={20} /> },
  { to: '/pipeline',    label: 'Pipeline',    icon: <Kanban size={20} /> },
  { to: '/dashboard',   label: 'Dashboard',   icon: <BarChart3 size={20} /> },
];

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const currentPage = NAV_ITEMS.find((item) =>
    location.pathname.startsWith(item.to)
  );

  return (
    <div className="flex h-dvh overflow-hidden bg-surface-subtle">
      {/* Overlay móvil */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden animate-fade-in"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-brand-dark transition-transform duration-300 lg:static lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        aria-label="Menú de navegación principal"
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 px-5 border-b border-white/10">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-accent shadow-lg">
            <Zap size={18} className="text-white" />
          </div>
          <div>
            <span className="font-display text-lg font-bold text-white tracking-tight">
              SectorIA
            </span>
            <p className="text-xs text-white/50 leading-none mt-0.5">
              Diagnostica · Propone · Cierra
            </p>
          </div>

          {/* Cerrar sidebar en móvil */}
          <button
            className="ml-auto text-white/60 hover:text-white lg:hidden p-1"
            onClick={() => setSidebarOpen(false)}
            aria-label="Cerrar menú"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navegación */}
        <nav className="flex-1 overflow-y-auto py-4 px-3" aria-label="Páginas">
          <ul className="space-y-1" role="list">
            {NAV_ITEMS.map(({ to, label, icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150',
                      isActive
                        ? 'bg-brand-medium text-white shadow-sm'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    )
                  }
                  aria-label={label}
                >
                  {icon}
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer del sidebar */}
        <div className="border-t border-white/10 p-4">
          <p className="text-xs text-white/30 text-center">
            SectorIA v0.1.0 · 17 sectores
          </p>
        </div>
      </aside>

      {/* Área principal */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-16 items-center gap-4 border-b border-surface-border bg-surface-base px-4 lg:px-6">
          {/* Botón hamburguesa (solo móvil) */}
          <button
            className="btn-ghost lg:hidden -ml-1 p-2"
            onClick={() => setSidebarOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={sidebarOpen}
          >
            <Menu size={20} />
          </button>

          {/* Título de la página actual */}
          <h1 className="font-display text-xl font-bold text-text-primary">
            {currentPage?.label ?? 'SectorIA'}
          </h1>
        </header>

        {/* Contenido de la página */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6" id="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
