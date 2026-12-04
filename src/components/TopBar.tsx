import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export type AppRoute =
  | 'dashboard'
  | 'module'
  | 'exercise'
  | 'breviario'
  | 'exam-sim'
  | 'progress'
  | 'geany-guide';

interface TopBarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onResumeStudy: () => void;
  hasStarted: boolean;
}

export function TopBar({
  currentRoute,
  onNavigate,
  onResumeStudy,
  hasStarted,
}: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ id: AppRoute; label: string }> = [
    { id: 'dashboard', label: 'Panoramica' },
    { id: 'module', label: 'Moduli' },
    { id: 'breviario', label: 'Breviario' },
    { id: 'exam-sim', label: 'Esame' },
    { id: 'progress', label: 'Progressi' },
  ];

  const handleNav = (id: AppRoute) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#232E42] bg-[#0B0F17]/95 backdrop-blur-sm print:hidden">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('dashboard')}
          className="font-display text-lg font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0 hover:text-sky-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
        >
          C Tutor Lab
        </button>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navItems.map((item) => {
            const active =
              currentRoute === item.id ||
              (item.id === 'module' && currentRoute === 'exercise');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded ${
                  active
                    ? 'text-slate-100'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-sky-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onResumeStudy();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            {hasStarted ? 'Riprendi studio' : 'Inizia Modulo 0'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Chiudi menu' : 'Apri menu'}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#232E42] bg-[#131A26] p-2 text-slate-300 hover:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#232E42] bg-[#0F1520] px-4 py-3 space-y-2">
          {navItems.map((item) => {
            const active =
              currentRoute === item.id ||
              (item.id === 'module' && currentRoute === 'exercise');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`block w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#182132] text-sky-400'
                    : 'text-slate-300 hover:bg-[#131A26] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onResumeStudy();
            }}
            className="w-full rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 cursor-pointer"
          >
            {hasStarted ? 'Riprendi studio' : 'Inizia Modulo 0'}
          </button>
        </div>
      )}
    </header>
  );
}
