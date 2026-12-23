import React from 'react';
import { Languages } from 'lucide-react';

export default function LanguageSwitcher() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-200">
      <Languages className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
      <span>EN</span>
    </span>
  );
}
