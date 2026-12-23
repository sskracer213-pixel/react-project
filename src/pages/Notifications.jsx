import React, { useState } from 'react';
import { Bell, Mail, CheckCheck, Check, Info } from 'lucide-react';

export default function Notifications({
  t,
  farmer,
  notifications,
  onMarkRead,
  onMarkAllRead,
}) {
  const [filterCat, setFilterCat] = useState('all');
  const [selectedNotif, setSelectedNotif] = useState(notifications[0] || null);

  const categories = [
    { id: 'all', label: t.notifications.allCategories },
    { id: 'registration', label: 'Registration' },
    { id: 'land', label: 'Land Details' },
    { id: 'analysis', label: 'Crop Analysis' },
    { id: 'treatment', label: 'Treatment' },
    { id: 'reminder', label: 'Reminder' },
  ];

  const filtered = notifications.filter(
    (n) => filterCat === 'all' || n.category === filterCat
  );

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t.notifications.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t.notifications.subtitle}
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-semibold text-white cursor-pointer self-start"
          >
            <CheckCheck className="h-4 w-4" />
            {t.notifications.markAllRead} ({unreadCount})
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setFilterCat(cat.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              filterCat === cat.id
                ? 'bg-emerald-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-slate-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Notifications List */}
        <div className="lg:col-span-3 space-y-3">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-sm text-slate-500">
              {t.notifications.empty}
            </div>
          ) : (
            filtered.map((notif) => {
              const isSelected = selectedNotif?.id === notif.id;
              return (
                <div
                  key={notif.id}
                  onClick={() => setSelectedNotif(notif)}
                  className={`rounded-2xl border p-4 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-emerald-500 ring-1 ring-emerald-500 bg-white dark:bg-slate-900'
                      : notif.read
                      ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                      : 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/25'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1 rounded-lg p-2 ${
                          notif.read
                            ? 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300'
                        }`}
                      >
                        <Bell className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {notif.titleEn}
                        </p>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {notif.messageEn}
                        </p>
                        <p className="mt-2 text-[11px] text-slate-400">
                          {new Date(notif.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {!notif.read ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onMarkRead(notif.id);
                        }}
                        className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                      >
                        <Check className="h-3 w-3" />
                        {t.notifications.markRead}
                      </button>
                    ) : (
                      <span className="shrink-0 rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {t.notifications.read}
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Simulated Email Notification Preview Panel */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t.notifications.previewEmail}
                </h3>
              </div>
              <span className="rounded-full bg-amber-100 dark:bg-amber-950/70 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                {t.common.simulatedEmailBadge}
              </span>
            </div>

            {selectedNotif ? (
              <div className="space-y-3 text-xs">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3.5 space-y-1.5 border border-slate-200 dark:border-slate-700">
                  <p>
                    <span className="font-semibold text-slate-500">To: </span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {farmer.email}
                    </span>
                  </p>
                  <p>
                    <span className="font-semibold text-slate-500">Subject: </span>
                    <span className="font-medium text-emerald-700 dark:text-emerald-400">
                      {selectedNotif.emailPreviewSubjectEn || selectedNotif.titleEn}
                    </span>
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-2 text-slate-700 dark:text-slate-300 leading-relaxed">
                  <p className="font-semibold">{`Dear ${farmer.name},`}</p>
                  <p>{selectedNotif.messageEn}</p>
                  <p className="pt-2 text-[11px] text-slate-500 dark:text-slate-400">
                    — Smart Farmer ({farmer.village}, {farmer.district})
                  </p>
                </div>

                <div className="flex items-start gap-2 rounded-xl bg-sky-50 dark:bg-sky-950/40 p-3 text-[11px] text-sky-900 dark:text-sky-200">
                  <Info className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
                  <p>{t.registration.emailDisclaimer}</p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500 py-8 text-center">
                {t.notifications.empty}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
