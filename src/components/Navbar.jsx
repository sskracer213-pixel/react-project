import React from 'react';
import { Menu, Bell } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';
import Logo from './Logo';

export default function Navbar({
  onMenuToggle,
  theme,
  onToggleTheme,
  t,
  unreadCount,
  onNavigate,
  farmerName,
}) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuToggle}
            aria-label="Toggle sidebar navigation"
            className="lg:hidden rounded-lg p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2.5 lg:hidden">
            <Logo className="h-9 w-9 shrink-0 rounded-xl" />
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                {t.appName}
              </p>
              <p className="text-[11px] text-emerald-700 dark:text-emerald-400 leading-tight">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            <span className="font-medium text-slate-800 dark:text-slate-100">
              {farmerName || t.appName}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeSwitcher theme={theme} onToggle={onToggleTheme} t={t} />

          <button
            type="button"
            onClick={() => onNavigate('notifications')}
            aria-label="Open notifications"
            className="relative rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
