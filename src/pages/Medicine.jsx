import React, { useState } from 'react';
import {
  ShieldAlert,
  Droplet,
  Package,
  Leaf,
  HardHat,
  Clock,
  AlertOctagon,
  Eye,
  CheckCircle2,
  X,
  Stethoscope,
  Sprout,
} from 'lucide-react';
import {
  LIQUID_MEDICINES,
  POWDER_MEDICINES,
  NATURAL_TREATMENTS,
  CROP_PEST_DISEASE_MAP,
  GROWTH_STAGE_OPTIONS,
} from '../data/medicines';

export default function Medicine({
  t,
  lands,
  cropPlan,
  protectionPlan,
  onSelectProduct,
}) {
  const [activeTab, setActiveTab] = useState('liquid'); // 'liquid' | 'powder' | 'natural'
  const [stageFilter, setStageFilter] = useState('all');
  const [pestFilter, setPestFilter] = useState('all');
  const [detailItem, setDetailItem] = useState(null);

  // Automatically use the crop selected during Farmer Registration (no duplicate crop dropdown)
  const registeredCrop = cropPlan?.crop || lands[0]?.currentCrop || 'Paddy';
  const primaryLand =
    lands.find((l) => l.currentCrop === registeredCrop) || lands[0] || null;

  const tabs = [
    { id: 'liquid', label: t.medicine.tabLiquid, icon: Droplet },
    { id: 'powder', label: t.medicine.tabPowder, icon: Package },
    { id: 'natural', label: t.medicine.tabNatural, icon: Leaf },
  ];

  const pestOptions = CROP_PEST_DISEASE_MAP[registeredCrop] || [
    { id: 'all', labelEn: `All ${registeredCrop} Issues` },
  ];

  const filterProducts = (items) =>
    items.filter((item) => {
      const matchesCrop = (item.suitableCrops || []).includes(registeredCrop);
      const matchesStage =
        stageFilter === 'all' || (item.targetStages || []).includes(stageFilter);
      const matchesPest =
        pestFilter === 'all' || (item.targetPests || []).includes(pestFilter);
      return matchesCrop && matchesStage && matchesPest;
    });

  const filteredLiquids = filterProducts(LIQUID_MEDICINES);
  const filteredPowders = filterProducts(POWDER_MEDICINES);

  const renderProductGrid = (items, categoryType) => {
    if (items.length === 0) {
      return (
        <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-8 text-center space-y-2">
          <Stethoscope className="h-8 w-8 text-amber-600 mx-auto" />
          <p className="text-base font-bold text-slate-900 dark:text-white">
            Please consult your local agricultural officer.
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
            No verified label entry matches this exact crop, growth stage, and pest combination in the local reference database. Always obtain local Agriculture Department guidance before applying pesticides.
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {items.map((item) => {
          const isSelected =
            categoryType === 'liquid'
              ? protectionPlan?.selectedLiquidId === item.id
              : protectionPlan?.selectedPowderId === item.id;

          return (
            <div
              key={item.id}
              className={`sf-card-hover rounded-2xl border bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col justify-between space-y-4 ${
                isSelected
                  ? 'border-emerald-600 ring-1 ring-emerald-500'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start gap-4">
                  <img
                    src={item.image}
                    alt={item.nameEn}
                    className="h-22 w-22 rounded-xl border border-slate-200 dark:border-slate-700 shrink-0 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          categoryType === 'liquid'
                            ? 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                        }`}
                      >
                        {item.typeLabelEn}
                      </span>
                      <span className="rounded-full bg-emerald-100 dark:bg-emerald-950/70 px-2 py-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                        ₹{item.priceAmount}
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {item.nameEn}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {item.priceEn}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 text-xs space-y-1">
                  <p className="font-semibold text-slate-600 dark:text-slate-400">
                    Suitable Crop & Target Issue
                  </p>
                  <p className="font-medium text-slate-800 dark:text-slate-200">
                    {registeredCrop} — {item.pestDisplayEn}
                  </p>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                  {item.purposeEn}
                </p>
              </div>

              <div className="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setDetailItem(item)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {t.common.viewDetails}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProduct && onSelectProduct(categoryType, item)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-600/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {isSelected ? 'Selected for Plan' : 'Select for Calculator'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.medicine.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {t.medicine.subtitle}
        </p>
      </div>

      {/* Selected Crop from Farmer Registration Info Card (No re-selection needed) */}
      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-white dark:bg-slate-900 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/60 p-2.5 text-emerald-700 dark:text-emerald-400">
            <Sprout className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Registered Crop & Related Information
            </p>
            <p className="text-base font-bold text-slate-900 dark:text-white">
              {registeredCrop} · {cropPlan?.variety || 'Standard Variety'} (
              {cropPlan?.hybridType || 'Non-Hybrid'})
            </p>
            {primaryLand && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Plot: {primaryLand.name} · {primaryLand.sizeAcres} Acres · {primaryLand.soilType} ·{' '}
                {primaryLand.waterSource}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Mandatory Safety Banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-red-200 dark:border-red-900 bg-red-50/90 dark:bg-red-950/40 p-4 text-sm text-red-950 dark:text-red-200">
        <ShieldAlert className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400 mt-0.5" />
        <div>
          <p className="font-bold">{t.medicine.safetyBannerTitle}</p>
          <p className="mt-1 text-xs leading-relaxed opacity-90">
            {t.medicine.safetyBannerBody}
          </p>
        </div>
      </div>

      {/* Growth Stage & Pest Filters (Crop automatically synced from Registration) */}
      {activeTab !== 'natural' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm">
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Growth Stage
            </label>
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
            >
              {GROWTH_STAGE_OPTIONS.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.labelEn}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Identified Pest or Disease ({registeredCrop})
            </label>
            <select
              value={pestFilter}
              onChange={(e) => setPestFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
            >
              {pestOptions.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.labelEn}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Category Content */}
      {activeTab === 'liquid' && renderProductGrid(filteredLiquids, 'liquid')}
      {activeTab === 'powder' && renderProductGrid(filteredPowders, 'powder')}

      {activeTab === 'natural' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
          {NATURAL_TREATMENTS.map((item) => (
            <div
              key={item.id}
              className="sf-card-hover rounded-2xl border border-emerald-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4"
            >
              <div className="flex items-start gap-4">
                <img
                  src={item.image}
                  alt={item.nameEn}
                  className="h-20 w-20 rounded-xl border border-emerald-200 dark:border-slate-700 shrink-0"
                />
                <div>
                  <span className="inline-block rounded-full bg-emerald-100 dark:bg-emerald-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                    {t.medicine.tabNatural}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                    {item.nameEn}
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-xs leading-relaxed">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p className="font-semibold text-slate-600 dark:text-slate-400">
                    {t.medicine.ingredients}
                  </p>
                  <p className="mt-1 text-slate-800 dark:text-slate-200">
                    {item.ingredientsEn}
                  </p>
                </div>

                <div className="rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 p-3">
                  <p className="font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                    {t.medicine.prepSteps}
                  </p>
                  <ul className="space-y-1 text-slate-800 dark:text-slate-200">
                    {item.preparationEn.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p className="font-semibold text-slate-600 dark:text-slate-400">
                    {t.medicine.applicationInfo}
                  </p>
                  <p className="mt-1 text-slate-800 dark:text-slate-200">
                    {item.applicationEn}
                  </p>
                </div>

                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 p-3 text-amber-900 dark:text-amber-200">
                  <span className="font-semibold">{t.medicine.safetyNote}: </span>
                  {item.safetyEn}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Product Details Modal */}
      {detailItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={detailItem.image}
                  alt={detailItem.nameEn}
                  className="h-16 w-16 rounded-xl border border-slate-200 dark:border-slate-700"
                />
                <div>
                  <span className="inline-block rounded-full bg-emerald-100 dark:bg-emerald-950/70 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                    {detailItem.typeLabelEn} · ₹{detailItem.priceAmount}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {detailItem.nameEn}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDetailItem(null)}
                aria-label="Close product modal"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <p className="font-semibold text-slate-500">{t.medicine.purpose}</p>
                <p className="mt-0.5 text-slate-800 dark:text-slate-200">
                  {detailItem.purposeEn}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <p className="font-semibold text-slate-500">{t.medicine.productInfo}</p>
                <p className="mt-0.5 text-slate-800 dark:text-slate-200">
                  {detailItem.productInfoEn}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 p-3">
                <p className="font-semibold text-emerald-800 dark:text-emerald-300">
                  Verified Label Instructions & Qualified Agricultural Guidance
                </p>
                <p className="mt-0.5 text-slate-800 dark:text-slate-200">
                  {detailItem.labelInstructionsEn}
                </p>
              </div>
              <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-2">
                <div className="flex items-start gap-2">
                  <HardHat className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <p>
                    <span className="font-semibold">{t.medicine.ppe}: </span>
                    {detailItem.ppeEn}
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
                  <p>
                    <span className="font-semibold">{t.medicine.phi}: </span>
                    {detailItem.phiEn}
                  </p>
                </div>
                <div className="flex items-start gap-2 text-red-700 dark:text-red-300">
                  <AlertOctagon className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                  <p>
                    <span className="font-semibold">{t.medicine.incompatibility}: </span>
                    {detailItem.incompatibilityEn}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onSelectProduct && onSelectProduct(detailItem.category, detailItem);
                  setDetailItem(null);
                }}
                className="flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                Select for Tank Calculator
              </button>
              <button
                type="button"
                onClick={() => setDetailItem(null)}
                className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium cursor-pointer"
              >
                {t.common.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
