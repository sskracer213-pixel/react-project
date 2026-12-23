import React, { useState } from 'react';
import { Leaf, Search, CheckCircle2 } from 'lucide-react';
import { NATURAL_FARMING_ITEMS } from '../data/naturalFarming';

export default function NaturalFarming({ t }) {
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [search, setSearch] = useState('');

  const topics = ['All', ...Array.from(new Set(NATURAL_FARMING_ITEMS.map((i) => i.category)))];

  const filtered = NATURAL_FARMING_ITEMS.filter((item) => {
    const matchesTopic = selectedTopic === 'All' || item.category === selectedTopic;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.nameEn.toLowerCase().includes(q) ||
      item.ingredientsEn.toLowerCase().includes(q) ||
      item.benefitsEn.toLowerCase().includes(q);
    return matchesTopic && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.naturalFarming.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {t.naturalFarming.subtitle}
        </p>
      </div>

      {/* Filter & Search */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`${t.common.search}...`}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {topics.map((topic) => {
            const label = topic === 'All' ? t.naturalFarming.allTopics : topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedTopic === topic
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-slate-800'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4"
          >
            <div className="flex items-start gap-4">
              <img
                src={item.image}
                alt={item.nameEn}
                className="h-20 w-20 rounded-xl border border-emerald-200 dark:border-slate-700 shrink-0"
              />
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                  <Leaf className="h-3 w-3" />
                  {item.category}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
                  {item.nameEn}
                </h3>
              </div>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <p className="font-semibold text-slate-600 dark:text-slate-400">
                  {t.naturalFarming.ingredients}
                </p>
                <p className="mt-1 text-slate-800 dark:text-slate-200">
                  {item.ingredientsEn}
                </p>
              </div>

              <div className="rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 p-3">
                <p className="font-semibold text-emerald-800 dark:text-emerald-300 mb-1.5">
                  {t.naturalFarming.steps}
                </p>
                <ol className="space-y-1.5 text-slate-800 dark:text-slate-200">
                  {item.stepsEn.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        {idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p className="font-semibold text-slate-600 dark:text-slate-400">
                    {t.naturalFarming.application}
                  </p>
                  <p className="mt-1 text-slate-800 dark:text-slate-200">
                    {item.applicationEn}
                  </p>
                </div>
                <div className="rounded-xl bg-lime-50/70 dark:bg-lime-950/30 p-3">
                  <p className="font-semibold text-lime-800 dark:text-lime-300 flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {t.naturalFarming.benefits}
                  </p>
                  <p className="mt-1 text-slate-800 dark:text-slate-200">
                    {item.benefitsEn}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
