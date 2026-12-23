import React, { useState } from 'react';
import {
  Search,
  PlusCircle,
  Sprout,
  Calendar,
  Clock,
  Layers,
  MapPin,
  CheckCircle2,
  X,
  Tag,
  ArrowRight,
} from 'lucide-react';
import { CROP_CATEGORIES } from '../data/crops';
import { getCropIllustration } from '../utils/illustrations';

export default function Seeds({
  t,
  seeds,
  lands,
  onAddSeed,
  cropPlan,
  onSelectSeedVariety,
  onSwitchRegisteredCrop,
  onNavigate,
}) {
  const [hybridFilter, setHybridFilter] = useState('All'); // 'All' | 'Hybrid' | 'Non-Hybrid'
  const [search, setSearch] = useState('');
  const [selectedSeed, setSelectedSeed] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Selected crop comes automatically from Farmer Registration / active cropPlan
  const selectedCrop = cropPlan?.crop || lands[0]?.currentCrop || 'Paddy';

  // Unique crops registered across the farmer's lands
  const registeredCrops = Array.from(
    new Set(lands.map((l) => l.currentCrop).filter(Boolean))
  );

  const [newSeed, setNewSeed] = useState({
    category: selectedCrop,
    variety: '',
    seedType: '',
    hybridType: 'Non-Hybrid',
    suitableSoil: '',
    suitableRegion: '',
    season: '',
    duration: '',
    seedPrice: '',
    basicInfo: '',
  });

  // Strictly display ONLY varieties belonging to the registered/selected crop
  const filteredSeeds = seeds.filter((seed) => {
    const matchesCrop = seed.category === selectedCrop;
    const matchesHybrid =
      hybridFilter === 'All' || (seed.hybridType || 'Non-Hybrid') === hybridFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      seed.variety.toLowerCase().includes(q) ||
      (seed.seedTypeEn || '').toLowerCase().includes(q) ||
      (seed.suitableSoilEn || '').toLowerCase().includes(q) ||
      (seed.suitableRegionEn || '').toLowerCase().includes(q) ||
      (seed.seasonEn || '').toLowerCase().includes(q);
    return matchesCrop && matchesHybrid && matchesSearch;
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newSeed.variety.trim()) return;
    const catMeta =
      CROP_CATEGORIES.find((c) => c.nameEn === selectedCrop) || CROP_CATEGORIES[0];
    const parsedPrice = Number(newSeed.seedPrice) || 0;

    onAddSeed({
      category: catMeta.nameEn,
      cropNameEn: catMeta.nameEn,
      variety: newSeed.variety.trim(),
      seedTypeEn: newSeed.seedType.trim() || 'Farmer Registered Seed',
      hybridType: newSeed.hybridType,
      image: getCropIllustration({
        label: newSeed.variety.trim().slice(0, 14),
        accent: '#15803d',
        bg: '#dcfce7',
        type: catMeta.nameEn === 'Paddy' ? 'paddy' : catMeta.nameEn === 'Cashew' ? 'tree' : 'pod',
      }),
      suitableSoilEn: newSeed.suitableSoil.trim() || 'Well-drained Loamy Soil',
      suitableRegionEn: newSeed.suitableRegion.trim() || 'Regional Agricultural Zone',
      seasonEn: newSeed.season.trim() || 'Kharif / Rabi',
      durationEn: newSeed.duration.trim() || '100–120 Days',
      seedPrice: parsedPrice,
      priceUnitEn: parsedPrice > 0 ? `₹${parsedPrice} (Farmer Entered)` : 'Verify local depot price',
      basicInfoEn:
        newSeed.basicInfo.trim() ||
        'Farmer-added seed variety saved locally for crop planning.',
      isCustom: true,
    });

    setNewSeed({
      category: selectedCrop,
      variety: '',
      seedType: '',
      hybridType: 'Non-Hybrid',
      suitableSoil: '',
      suitableRegion: '',
      season: '',
      duration: '',
      seedPrice: '',
      basicInfo: '',
    });
    setShowAddModal(false);
  };

  const cropMeta = CROP_CATEGORIES.find((c) => c.nameEn === selectedCrop);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t.seeds.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t.seeds.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setNewSeed((prev) => ({ ...prev, category: selectedCrop }));
            setShowAddModal(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer self-start"
        >
          <PlusCircle className="h-4 w-4" />
          {t.seeds.addSeedBtn}
        </button>
      </div>

      {/* Synced Crop & Selected Variety Banner */}
      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {cropMeta && (
              <img
                src={cropMeta.image}
                alt={selectedCrop}
                className="h-14 w-14 rounded-xl border border-slate-200 dark:border-slate-700 shrink-0"
              />
            )}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Selected Crop (From Farmer Registration)
              </p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {selectedCrop}
              </h3>
              {cropPlan?.variety && (
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                  Selected Seed Variety:{' '}
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                    {cropPlan.variety} ({cropPlan.hybridType || 'Non-Hybrid'})
                  </span>
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {registeredCrops.length > 1 &&
              registeredCrops.map((cropName) => (
                <button
                  key={cropName}
                  type="button"
                  onClick={() => onSwitchRegisteredCrop && onSwitchRegisteredCrop(cropName)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                    selectedCrop === cropName
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-500'
                  }`}
                >
                  {cropName}
                </button>
              ))}
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('registration')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 cursor-pointer"
            >
              Change Crop in Registration
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Hybrid Filter + Search */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Hybrid / Non-Hybrid Filter
            </label>
            <div className="flex rounded-xl border border-slate-300 dark:border-slate-700 overflow-hidden bg-white dark:bg-slate-800">
              {['All', 'Non-Hybrid', 'Hybrid'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setHybridFilter(type)}
                  className={`flex-1 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    hybridFilter === type
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              {t.common.search}
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.seeds.searchPlaceholder}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Individual Varieties Under Selected Crop */}
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">
          {selectedCrop} — Seed Varieties ({filteredSeeds.length})
        </h3>

        {filteredSeeds.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {t.seeds.noSeedsFound}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredSeeds.map((seed) => {
              const isSelectedForFarm =
                cropPlan?.seedId === seed.id ||
                (cropPlan?.crop === seed.category && cropPlan?.variety === seed.variety);

              return (
                <div
                  key={seed.id}
                  className={`sf-card-hover rounded-2xl border bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col justify-between ${
                    isSelectedForFarm
                      ? 'border-emerald-600 ring-1 ring-emerald-500'
                      : 'border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-700'
                  }`}
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <img
                        src={seed.image}
                        alt={`${seed.cropNameEn} - ${seed.variety}`}
                        className="h-20 w-20 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                            <Sprout className="h-3 w-3" />
                            {seed.cropNameEn}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              seed.hybridType === 'Hybrid'
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                                : 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300'
                            }`}
                          >
                            {seed.hybridType || 'Non-Hybrid'}
                          </span>
                        </div>
                        <h4 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white truncate">
                          {seed.variety}
                        </h4>
                        <p className="mt-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          {seed.priceUnitEn}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {seed.basicInfoEn}
                    </p>

                    <div className="mt-3.5 space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3 text-xs">
                      {seed.seedTypeEn && (
                        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                          <Tag className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span className="font-semibold">Seed Type:</span>
                          <span className="truncate">{seed.seedTypeEn}</span>
                        </div>
                      )}

                      {seed.category === 'Cashew' ? (
                        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                          <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span className="font-semibold">Suitable Region:</span>
                          <span className="truncate">{seed.suitableRegionEn}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                          <Layers className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span className="font-semibold">{t.seeds.suitableSoil}:</span>
                          <span className="truncate">{seed.suitableSoilEn}</span>
                        </div>
                      )}

                      <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                        <span className="font-semibold">{t.seeds.growingSeason}:</span>
                        <span className="truncate">{seed.seasonEn}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                        <Clock className="h-3.5 w-3.5 text-sky-600 shrink-0" />
                        <span className="font-semibold">{t.seeds.duration}:</span>
                        <span className="truncate">{seed.durationEn}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectSeedVariety && onSelectSeedVariety(seed)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        isSelectedForFarm
                          ? 'bg-emerald-600 text-white'
                          : 'bg-emerald-600/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white'
                      }`}
                    >
                      {isSelectedForFarm && <CheckCircle2 className="h-3.5 w-3.5" />}
                      {isSelectedForFarm ? 'Selected Variety' : 'Select Variety'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedSeed(seed)}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      {t.common.viewDetails}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Seed Details Modal */}
      {selectedSeed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={selectedSeed.image}
                  alt={selectedSeed.variety}
                  className="h-16 w-16 rounded-xl border border-slate-200 dark:border-slate-700"
                />
                <div>
                  <p className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-400">
                    {selectedSeed.cropNameEn} · {selectedSeed.hybridType || 'Non-Hybrid'}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {selectedSeed.variety}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {selectedSeed.priceUnitEn}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSeed(null)}
                aria-label="Close seed modal"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              {selectedSeed.seedTypeEn && (
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Seed Type
                  </p>
                  <p className="mt-0.5 font-medium">{selectedSeed.seedTypeEn}</p>
                </div>
              )}
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {selectedSeed.category === 'Cashew' ? 'Suitable Region' : t.seeds.suitableSoil}
                </p>
                <p className="mt-0.5 font-medium">
                  {selectedSeed.category === 'Cashew'
                    ? selectedSeed.suitableRegionEn
                    : selectedSeed.suitableSoilEn}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.seeds.growingSeason} & {t.seeds.duration}
                </p>
                <p className="mt-0.5 font-medium">
                  {selectedSeed.seasonEn} · {selectedSeed.durationEn}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 p-3">
                <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  {t.seeds.basicInfo}
                </p>
                <p className="mt-1 leading-relaxed">{selectedSeed.basicInfoEn}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onSelectSeedVariety && onSelectSeedVariety(selectedSeed);
                  setSelectedSeed(null);
                }}
                className="flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                Use This Variety
              </button>
              <button
                type="button"
                onClick={() => setSelectedSeed(null)}
                className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                {t.common.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add New Seed Variety Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleAddSubmit}
            className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {t.seeds.addSeedBtn} ({selectedCrop})
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t.seeds.cropCategory}
                </label>
                <input
                  type="text"
                  readOnly
                  value={selectedCrop}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/70 px-3 py-2 text-sm text-slate-700 dark:text-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t.seeds.varietyName} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., ADT 45"
                  value={newSeed.variety}
                  onChange={(e) => setNewSeed({ ...newSeed, variety: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Hybrid / Non-Hybrid
                </label>
                <select
                  value={newSeed.hybridType}
                  onChange={(e) => setNewSeed({ ...newSeed, hybridType: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
                >
                  <option value="Non-Hybrid">Non-Hybrid</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Seed / Plant Price (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="e.g., 50"
                  value={newSeed.seedPrice}
                  onChange={(e) => setNewSeed({ ...newSeed, seedPrice: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t.seeds.suitableSoil}
                </label>
                <input
                  type="text"
                  placeholder="e.g., Clay Loam"
                  value={newSeed.suitableSoil}
                  onChange={(e) => setNewSeed({ ...newSeed, suitableSoil: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t.seeds.growingSeason}
                </label>
                <input
                  type="text"
                  placeholder="e.g., Samba (Aug–Jan)"
                  value={newSeed.season}
                  onChange={(e) => setNewSeed({ ...newSeed, season: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t.seeds.duration}
                </label>
                <input
                  type="text"
                  placeholder="e.g., 135 Days"
                  value={newSeed.duration}
                  onChange={(e) => setNewSeed({ ...newSeed, duration: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t.seeds.basicInfo}
                </label>
                <textarea
                  rows={2}
                  value={newSeed.basicInfo}
                  onChange={(e) => setNewSeed({ ...newSeed, basicInfo: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                {t.seeds.saveSeed}
              </button>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                {t.common.cancel}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
