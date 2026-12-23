import React from 'react';
import {
  MapPin,
  Wheat,
  Sprout,
  Bell,
  CloudSun,
  Droplets,
  Wind,
  CloudRain,
  PlusCircle,
  ScanSearch,
  Calculator,
  Activity,
  ArrowRight,
  CalendarDays,
  CalendarClock,
  IndianRupee,
  FileText,
} from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import { DEMO_WEATHER } from '../data/crops';
import { LIQUID_MEDICINES, POWDER_MEDICINES } from '../data/medicines';
import { calculateDaysSinceSowing, calculateNextInspectionDate } from '../utils/storage';

export default function Dashboard({
  t,
  farmer,
  lands,
  seeds,
  cropPlan,
  protectionPlan,
  notifications,
  activities,
  onNavigate,
}) {
  const totalAcres = lands.reduce((sum, l) => sum + (Number(l.sizeAcres) || 0), 0);
  const unreadNotifications = notifications.filter((n) => !n.read);

  const liquidProduct = LIQUID_MEDICINES.find(
    (m) => m.id === protectionPlan?.selectedLiquidId
  );
  const powderProduct = POWDER_MEDICINES.find(
    (m) => m.id === protectionPlan?.selectedPowderId
  );
  const seedExpense =
    (Number(cropPlan?.seedPrice) || 0) * (Number(cropPlan?.seedQuantityKg) || 1);
  const liquidExpense = Number(liquidProduct?.priceAmount) || 0;
  const powderExpense = Number(powderProduct?.priceAmount) || 0;
  const totalExpenses = seedExpense + liquidExpense + powderExpense;

  const currentCropDays = calculateDaysSinceSowing(cropPlan?.startingDate);
  const nextInspection = calculateNextInspectionDate(
    cropPlan?.startingDate,
    cropPlan?.endingDate
  );

  // Aggregate acreage by crop for chart
  const cropBreakdownMap = lands.reduce((acc, land) => {
    const cropKey = land.currentCrop || 'Other';
    acc[cropKey] = (acc[cropKey] || 0) + (Number(land.sizeAcres) || 0);
    return acc;
  }, {});
  const cropBreakdown = Object.entries(cropBreakdownMap).map(([crop, acres]) => ({
    crop,
    label: crop,
    acres: Number(acres.toFixed(2)),
  }));
  const maxAcres = Math.max(...cropBreakdown.map((item) => item.acres), 1);

  const quickActions = [
    {
      label: t.dashboard.actions.browseSeeds,
      icon: Sprout,
      target: 'seeds',
      color: 'bg-lime-50 text-lime-700 dark:bg-lime-950/60 dark:text-lime-300',
    },
    {
      label: t.nav.cropDays,
      icon: CalendarDays,
      target: 'cropDays',
      color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    },
    {
      label: t.dashboard.actions.calcTank,
      icon: Calculator,
      target: 'calculator',
      color: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
    },
    {
      label: t.nav.prescription,
      icon: FileText,
      target: 'prescription',
      color: 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300',
    },
    {
      label: t.dashboard.actions.checkCrop,
      icon: ScanSearch,
      target: 'analysis',
      color: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    },
    {
      label: t.dashboard.actions.addLand,
      icon: PlusCircle,
      target: 'registration',
      color: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Hero */}
      <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-900/60 bg-gradient-to-r from-emerald-700 to-green-600 dark:from-emerald-900 dark:to-green-900 p-6 text-white shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-100">
              {farmer.village}, {farmer.district} · {farmer.state}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold">
              {t.dashboard.welcome}, {farmer.name}
            </h2>
            <p className="mt-1.5 text-sm text-emerald-50/90 max-w-2xl">
              {t.dashboard.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('prescription')}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-emerald-800 shadow-sm hover:bg-emerald-50 transition-colors cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              {t.nav.prescription}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('calculator')}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-800/60 border border-emerald-400/40 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              <Calculator className="h-4 w-4" />
              {t.dashboard.actions.calcTank}
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Dashboard KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <DashboardCard
          title={t.dashboard.totalLands}
          value={`${totalAcres.toFixed(2)} ${t.common.acres}`}
          subtitle={`${lands.length} registered plot(s)`}
          icon={MapPin}
          onClick={() => onNavigate('registration')}
        />
        <DashboardCard
          title={t.dashboard.selectedCropCard}
          value={cropPlan?.crop || 'Paddy'}
          subtitle={`${cropPlan?.hybridType || 'Non-Hybrid'} · ${seeds.length} ${t.dashboard.seedVarieties}`}
          icon={Wheat}
          accentClass="bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400"
          onClick={() => onNavigate('seeds')}
        />
        <DashboardCard
          title={t.dashboard.seedVarietyCard}
          value={cropPlan?.variety || '—'}
          subtitle={`${cropPlan?.hybridType || 'Non-Hybrid'} · ₹${cropPlan?.seedPrice || 0}`}
          icon={Sprout}
          accentClass="bg-lime-50 text-lime-700 dark:bg-lime-950/60 dark:text-lime-400"
          onClick={() => onNavigate('seeds')}
        />
        <DashboardCard
          title={t.dashboard.currentCropDaysCard}
          value={`${currentCropDays} Days`}
          subtitle={`Start Date: ${cropPlan?.startingDate || '—'}`}
          icon={CalendarDays}
          accentClass="bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400"
          onClick={() => onNavigate('cropDays')}
        />
        <DashboardCard
          title={t.dashboard.nextInspectionCard}
          value={nextInspection || '—'}
          subtitle="Repeats every 15 days from Starting Date"
          icon={CalendarClock}
          accentClass="bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-400"
          onClick={() => onNavigate('cropDays')}
        />
        <DashboardCard
          title={t.dashboard.totalExpensesCard}
          value={`₹${totalExpenses.toLocaleString()}`}
          subtitle="Seed + Liquid/Powder estimate"
          icon={IndianRupee}
          accentClass="bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-400"
          onClick={() => onNavigate('prescription')}
        />
      </div>

      {/* Middle Row: Chart + Weather */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.dashboard.cropDistribution}
            </h3>
            <span className="text-xs font-medium rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 px-2.5 py-1">
              {totalAcres.toFixed(2)} {t.common.acres}
            </span>
          </div>

          {cropBreakdown.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
              {t.dashboard.noLandsYet}
            </p>
          ) : (
            <div className="space-y-4">
              {cropBreakdown.map((item) => {
                const widthPct = Math.max(8, Math.round((item.acres / maxAcres) * 100));
                return (
                  <div key={item.crop} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {item.label}
                      </span>
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {item.acres} {t.common.acres}
                      </span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-600 transition-all duration-300"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Quick Actions Grid */}
          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
            <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3">
              {t.dashboard.quickActions}
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.target}
                    type="button"
                    onClick={() => onNavigate(action.target)}
                    className="sf-card-hover flex items-center gap-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800 p-3 text-left hover:border-emerald-400 dark:hover:border-emerald-700 hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer"
                  >
                    <span className={`rounded-lg p-2 ${action.color}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-tight">
                      {action.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Weather Demo Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {t.dashboard.weatherTitle}
              </h3>
              <span className="rounded-full bg-amber-100 dark:bg-amber-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                {t.common.demoBadge}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {DEMO_WEATHER.locationEn}
            </p>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-gradient-to-br from-sky-50 to-emerald-50 dark:from-slate-800 dark:to-emerald-950/40 p-4 border border-sky-100 dark:border-slate-700">
              <div>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">
                  {DEMO_WEATHER.tempC}°C
                </p>
                <p className="mt-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                  {DEMO_WEATHER.conditionEn}
                </p>
              </div>
              <CloudSun className="h-12 w-12 text-amber-500 shrink-0" />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-2.5">
                <Droplets className="h-4 w-4 text-sky-600 mx-auto" />
                <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
                  {DEMO_WEATHER.humidity}%
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{t.dashboard.humidity}</p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-2.5">
                <Wind className="h-4 w-4 text-emerald-600 mx-auto" />
                <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
                  {DEMO_WEATHER.windKmh} km/h
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{t.dashboard.wind}</p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-2.5">
                <CloudRain className="h-4 w-4 text-indigo-600 mx-auto" />
                <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
                  {DEMO_WEATHER.rainChance}%
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{t.dashboard.rainChance}</p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-4 gap-2 text-center">
            {DEMO_WEATHER.forecast.map((day) => (
              <div key={day.dayEn} className="rounded-lg bg-slate-50 dark:bg-slate-800/50 py-2 px-1">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {day.dayEn}
                </p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100 mt-0.5">
                  {day.temp}
                </p>
                <p className="text-[10px] text-sky-600 dark:text-sky-400">{day.rain}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Upcoming Inspection + Recent Activities + Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-white">
              <CalendarClock className="h-4.5 w-4.5 text-emerald-600" />
              {t.dashboard.upcomingActivitiesCard}
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('cropDays')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              {t.common.edit}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/30 p-3.5">
              <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                15-Day Crop Inspection ({cropPlan?.crop})
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                {nextInspection || '—'}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Schedule window: {cropPlan?.startingDate || '—'} to {cropPlan?.endingDate || '—'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                Farmer Prescription Ready
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Generate, download PDF, or print your {cropPlan?.crop} ({cropPlan?.variety}) report.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-white">
              <Activity className="h-4.5 w-4.5 text-emerald-600" />
              {t.dashboard.recentActivities}
            </h3>
          </div>
          <div className="space-y-3">
            {activities.slice(0, 4).map((act) => (
              <div
                key={act.id}
                className="flex items-start gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3"
              >
                <span className="mt-1.5 h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                    {act.titleEn}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {new Date(act.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-white">
              <Bell className="h-4.5 w-4.5 text-emerald-600" />
              {t.dashboard.notificationsTitle} ({unreadNotifications.length})
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('notifications')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              {t.dashboard.viewAll}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="space-y-3">
            {notifications.slice(0, 3).map((notif) => (
              <div
                key={notif.id}
                className={`rounded-xl border p-3 ${
                  notif.read
                    ? 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30'
                    : 'border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/50 dark:bg-emerald-950/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white line-clamp-1">
                    {notif.titleEn}
                  </p>
                  {!notif.read && (
                    <span className="shrink-0 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      {t.notifications.unread}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">
                  {notif.messageEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
