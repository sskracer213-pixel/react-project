import React, { useState } from 'react';
import { CalendarDays, CheckCircle2, Sprout, ArrowRight, RefreshCw } from 'lucide-react';
import { calculateNextInspectionDate } from '../utils/storage';

export default function CropDays({
  t,
  cropPlan,
  onUpdateCropPlan,
  onNavigate,
}) {
  const [savedMsg, setSavedMsg] = useState('');

  const startingDate = cropPlan.startingDate || '';
  const endingDate = cropPlan.endingDate || '';
  const nextInspectionDate = calculateNextInspectionDate(startingDate, endingDate);

  const handleStartingDateChange = (newStart) => {
    const computedNext = calculateNextInspectionDate(newStart, endingDate);
    onUpdateCropPlan({
      ...cropPlan,
      startingDate: newStart,
      nextInspectionDate: computedNext,
    });
  };

  const handleEndingDateChange = (newEnd) => {
    const computedNext = calculateNextInspectionDate(startingDate, newEnd);
    onUpdateCropPlan({
      ...cropPlan,
      endingDate: newEnd,
      nextInspectionDate: computedNext,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateCropPlan({
      ...cropPlan,
      startingDate,
      endingDate,
      nextInspectionDate,
    });
    setSavedMsg('Sowing inspection schedule saved.');
    setTimeout(() => setSavedMsg(''), 3500);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.cropDays.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {t.cropDays.subtitle}
        </p>
      </div>

      {/* Selected Crop & Seed Variety Card */}
      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/60 p-3 text-emerald-700 dark:text-emerald-400">
            <Sprout className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Selected Crop & Seed Variety
            </p>
            <p className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
              {cropPlan.crop} — {cropPlan.variety}{' '}
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                ({cropPlan.hybridType || 'Non-Hybrid'})
              </span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('seeds')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 px-3.5 py-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 cursor-pointer self-start"
        >
          Change Variety
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Sowing Inspection Schedule (Only Starting Date, Ending Date, Next Inspection Date) */}
      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-5"
      >
        <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 dark:border-slate-800">
          <CalendarDays className="h-5 w-5 text-emerald-600" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {t.cropDays.scheduleTitle}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              1. {t.cropDays.startingDate} *
            </label>
            <input
              type="date"
              required
              value={startingDate}
              onChange={(e) => handleStartingDateChange(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              2. {t.cropDays.endingDate} *
            </label>
            <input
              type="date"
              required
              min={startingDate || undefined}
              value={endingDate}
              onChange={(e) => handleEndingDateChange(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Auto-calculated Next Inspection Date (Read-Only, repeats every 15 days) */}
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              3. {t.cropDays.nextInspectionDate}
            </label>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              <RefreshCw className="h-3 w-3" />
              Every 15 Days
            </span>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {nextInspectionDate || 'Enter Starting Date'}
          </p>
          <p className="text-xs text-emerald-800/80 dark:text-emerald-300/80">
            {t.cropDays.autoCalcNote}
          </p>
        </div>

        {savedMsg && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {savedMsg}
          </div>
        )}

        <button
          type="submit"
          className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          {t.cropDays.saveSchedule}
        </button>
      </form>
    </div>
  );
}
