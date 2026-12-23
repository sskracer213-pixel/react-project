import React from 'react';
import {
  LayoutDashboard,
  UserPlus,
  Sprout,
  CalendarDays,
  ScanSearch,
  FlaskConical,
  Calculator,
  FileText,
  Leaf,
  Bell,
  Settings,
  X,
} from 'lucide-react';
import Logo from './Logo';

export const NAV_ITEMS = [
  { id: 'dashboard', key: 'dashboard', icon: LayoutDashboard },
  { id: 'registration', key: 'registration', icon: UserPlus },
  { id: 'seeds', key: 'seeds', icon: Sprout },
  { id: 'cropDays', key: 'cropDays', icon: CalendarDays },
  { id: 'analysis', key: 'analysis', icon: ScanSearch },
  { id: 'medicine', key: 'medicine', icon: FlaskConical },
  { id: 'calculator', key: 'calculator', icon: Calculator },
  { id: 'prescription', key: 'prescription', icon: FileText },
  { id: 'naturalFarming', key: 'naturalFarming', icon: Leaf },
  { id: 'notifications', key: 'notifications', icon: Bell },
  { id: 'settings', key: 'settings', icon: Settings },
];

export default function Sidebar({ activePage, onNavigate, isOpen, onClose, t, unreadCount }) {
  return (
    <>
      {isOpen && (
        <div
          className="no-print fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`no-print fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-transform duration-200 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5">
          <div className="flex items-center gap-3">
            <Logo className="h-10 w-10 shrink-0 shadow-sm rounded-xl" />
            <div>
              <h1 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                {t.appName}
              </h1>
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="lg:hidden rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            const label = t.nav[item.key];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-slate-800/80 hover:text-emerald-800 dark:hover:text-emerald-300'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`h-4.5 w-4.5 shrink-0 ${
                      isActive ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  />
                  <span className="truncate">{label}</span>
                </span>
                {item.id === 'notifications' && unreadCount > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300'
                    }`}
                  >
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 dark:border-slate-800 p-4">
          <div className="rounded-xl bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-900/60 p-3">
            <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-300">
              {t.common.demoBadge}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-emerald-800/80 dark:text-emerald-400/90">
              {t.registration.emailDisclaimer.slice(0, 95)}...
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
