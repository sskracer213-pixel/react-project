import React from 'react';

export default function DashboardCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accentClass = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400',
  onClick,
}) {
  const Wrapper = onClick ? 'button' : 'div';
  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`w-full text-left rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm transition-all ${
        onClick ? 'hover:border-emerald-400 dark:hover:border-emerald-700 hover:shadow-md cursor-pointer' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <p className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white truncate">
            {value}
          </p>
          {subtitle && (
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
              {subtitle}
            </p>
          )}
        </div>
        {Icon && (
          <div className={`shrink-0 rounded-xl p-3 ${accentClass}`}>
            <Icon className="h-6 w-6" />
          </div>
        )}
      </div>
    </Wrapper>
  );
}
