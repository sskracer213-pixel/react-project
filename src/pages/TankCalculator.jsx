import React, { useState } from 'react';
import {
  Droplets,
  AlertCircle,
  CheckSquare,
  Layers,
  FileText,
  ArrowRight,
  Droplet,
  Package,
  MapPin,
  Sprout,
} from 'lucide-react';
import { CROP_CATEGORIES } from '../data/crops';
import { LIQUID_MEDICINES, POWDER_MEDICINES } from '../data/medicines';
import { calculateTankSpray } from '../utils/calculations';

const SIMPLE_TANK_CAPACITIES = [10, 12, 16];

export default function TankCalculator({
  t,
  lands,
  cropPlan,
  protectionPlan,
  onSaveTankPlan,
  onLogTankCalculation,
  onNavigate,
}) {
  const savedTank = protectionPlan?.tankCalculation || {};

  // Automatically fetch registered farmer's land size and selected crop
  const registeredCrop = cropPlan?.crop || lands[0]?.currentCrop || 'Paddy';
  const totalRegisteredAcres = lands.reduce(
    (sum, l) => sum + (Number(l.sizeAcres) || 0),
    0
  );
  const landSizeAcres = totalRegisteredAcres > 0 ? totalRegisteredAcres : 0;

  const cropMeta =
    CROP_CATEGORIES.find((c) => c.nameEn === registeredCrop) || CROP_CATEGORIES[0];

  // Use existing crop water requirement logic without inventing arbitrary rates
  const waterPerAcre = cropMeta.typicalWaterPerAcre || 200;

  const initialCapacity = SIMPLE_TANK_CAPACITIES.includes(savedTank.tankCapacity)
    ? savedTank.tankCapacity
    : 16;
  const [tankCapacity, setTankCapacity] = useState(initialCapacity);

  const liquidMeta =
    LIQUID_MEDICINES.find((m) => m.id === protectionPlan?.selectedLiquidId) ||
    LIQUID_MEDICINES[0];
  const powderMeta =
    POWDER_MEDICINES.find((m) => m.id === protectionPlan?.selectedPowderId) ||
    POWDER_MEDICINES[0];

  const waterResult = calculateTankSpray({
    landSizeAcres,
    waterPerAcre,
    tankCapacity,
    labelRate: 0,
    rateUnit: 'ml_per_liter',
  });

  const tankComparison = SIMPLE_TANK_CAPACITIES.map((cap) =>
    calculateTankSpray({
      landSizeAcres,
      waterPerAcre,
      tankCapacity: cap,
      labelRate: 0,
      rateUnit: 'ml_per_liter',
    })
  );

  const buildSnapshot = () => ({
    selectedLiquidId: liquidMeta.id,
    selectedPowderId: powderMeta.id,
    liquidCustomPrice: liquidMeta.priceAmount,
    powderCustomPrice: powderMeta.priceAmount,
    tankCalculation: {
      crop: registeredCrop,
      landSizeAcres: waterResult.acres,
      waterPerAcre: waterResult.waterRate,
      tankCapacity: waterResult.capacity,
      totalWater: waterResult.totalWater,
      tanksRequired: waterResult.tanksRequired,
      applicationMode: 'both',
      liquidRate: 0,
      liquidRateUnit: 'ml_per_liter',
      liquidTotalQuantity: 'Refer to approved product label',
      liquidPerTankQuantity: 'Refer to approved product label',
      powderRate: 0,
      powderRateUnit: 'g_per_liter',
      powderTotalQuantity: 'Refer to approved product label',
      powderPerTankQuantity: 'Refer to approved product label',
      labelVerified: false,
    },
  });

  const handleSaveCalculationLog = () => {
    if (onSaveTankPlan) {
      onSaveTankPlan(buildSnapshot());
    }
    if (onLogTankCalculation && waterResult.totalWater > 0) {
      onLogTankCalculation({
        crop: registeredCrop,
        acres: waterResult.acres,
        totalWater: waterResult.totalWater,
        tankCapacity: waterResult.capacity,
        tanksRequired: waterResult.tanksRequired,
      });
    }
  };

  const handleGoToPrescription = () => {
    handleSaveCalculationLog();
    if (onNavigate) onNavigate('prescription');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t.calculator.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Automatically uses your registered land size and selected crop to calculate water volume and tank refills.
          </p>
        </div>

        <button
          type="button"
          onClick={handleGoToPrescription}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm cursor-pointer self-start"
        >
          <FileText className="h-4 w-4" />
          Open Farmer Prescription
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Auto-Synced Registered Land Size & Selected Crop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-white dark:bg-slate-900 p-4 flex items-center gap-3 shadow-sm">
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/60 p-2.5 text-emerald-700 dark:text-emerald-400">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Total Land (From Farmer Registration)
            </p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">
              {landSizeAcres.toFixed(2)} Acres
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-white dark:bg-slate-900 p-4 flex items-center gap-3 shadow-sm">
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/60 p-2.5 text-emerald-700 dark:text-emerald-400">
            <Sprout className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Selected Crop (From Farmer Registration)
            </p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">
              {registeredCrop} ({waterPerAcre} L/acre)
            </p>
            <p className="text-[11px] text-slate-500">{cropMeta.waterNoteEn}</p>
          </div>
        </div>
      </div>

      {/* Safety Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-4 text-xs sm:text-sm text-amber-950 dark:text-amber-200">
        <AlertCircle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
        <p>
          Chemical quantities are never invented or independently generated. Always refer strictly to approved product labels and qualified agricultural guidance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Tank Capacity Selection */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
              Select Tank Capacity
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {SIMPLE_TANK_CAPACITIES.map((cap) => (
                <button
                  key={cap}
                  type="button"
                  onClick={() => setTankCapacity(cap)}
                  className={`rounded-xl py-3 px-3 text-sm font-bold border transition-colors cursor-pointer ${
                    tankCapacity === cap
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                      : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-emerald-500'
                  }`}
                >
                  {cap} Litres
                </button>
              ))}
            </div>
          </div>

          {/* Separate Liquid & Powder Label-Approved Reference */}
          <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-4">
            <div className="rounded-xl border border-sky-200 dark:border-sky-900 bg-sky-50/50 dark:bg-sky-950/20 p-3.5 space-y-1">
              <p className="flex items-center gap-1.5 text-xs font-bold text-sky-800 dark:text-sky-300">
                <Droplet className="h-3.5 w-3.5" />
                Liquid Category (Verified Label Reference)
              </p>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {liquidMeta.nameEn}
              </p>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                {liquidMeta.labelInstructionsEn}
              </p>
            </div>

            <div className="rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/20 p-3.5 space-y-1">
              <p className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                <Package className="h-3.5 w-3.5" />
                Powder Category (Verified Label Reference)
              </p>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {powderMeta.nameEn}
              </p>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                {powderMeta.labelInstructionsEn}
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={handleSaveCalculationLog}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              <CheckSquare className="h-4 w-4" />
              Save Tank Calculation
            </button>
            <button
              type="button"
              onClick={handleGoToPrescription}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              Generate Farmer Prescription
            </button>
          </div>
        </div>

        {/* Calculation Results */}
        <div className="lg:col-span-3 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                Total Land
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                {waterResult.acres} Acres
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Registered Crop: {registeredCrop}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                Selected Tank Capacity
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                {waterResult.capacity} Litres
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Water Rate: {waterResult.waterRate} Litres / Acre
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                <Droplets className="h-4 w-4 text-sky-600" />
                Required Water
              </div>
              <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                {waterResult.totalWater} Litres
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {waterResult.acres} Acres × {waterResult.waterRate} Litres/Acre
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                <Layers className="h-4 w-4 text-emerald-600" />
                Total Tanks Required
              </div>
              <p className="mt-2 text-3xl font-bold text-emerald-700 dark:text-emerald-400">
                {waterResult.tanksRequired}{' '}
                <span className="text-base font-semibold">
                  {waterResult.tanksRequired === 1 ? 'Tank' : 'Tanks'}
                </span>
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {waterResult.hasUnusedCapacity
                  ? `Final tank has ${waterResult.unusedCapacityLastTank} L unused capacity`
                  : 'Exact fit — no unused tank capacity'}
              </p>
            </div>
          </div>

          {/* 10L / 12L / 16L Tank Comparison Table */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-3">
              Tank Capacity Comparison (10 L / 12 L / 16 L)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-xs uppercase text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="px-3.5 py-2.5">Tank Size</th>
                    <th className="px-3.5 py-2.5">Required Water</th>
                    <th className="px-3.5 py-2.5">Total Tanks Required</th>
                    <th className="px-3.5 py-2.5">Final Tank Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {tankComparison.map((row) => {
                    const isSelected = row.capacity === tankCapacity;
                    return (
                      <tr
                        key={row.capacity}
                        onClick={() => setTankCapacity(row.capacity)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-emerald-50/80 dark:bg-emerald-950/40'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                        }`}
                      >
                        <td className="px-3.5 py-3 font-bold text-slate-900 dark:text-white">
                          {row.capacity} Litres
                        </td>
                        <td className="px-3.5 py-3 font-medium text-slate-700 dark:text-slate-300">
                          {row.totalWater} Litres
                        </td>
                        <td className="px-3.5 py-3 font-semibold text-emerald-700 dark:text-emerald-400">
                          {row.tanksRequired} {row.tanksRequired === 1 ? 'Tank' : 'Tanks'}
                        </td>
                        <td className="px-3.5 py-3 text-xs text-slate-600 dark:text-slate-300">
                          {row.totalWater === 0
                            ? '0 L'
                            : row.hasUnusedCapacity
                            ? `${row.remainderWater} L (${row.unusedCapacityLastTank} L unused)`
                            : `${row.capacity} L (full tank)`}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
