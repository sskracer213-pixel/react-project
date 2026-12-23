import React, { useState } from 'react';
import {
  FileText,
  Download,
  Printer,
  Mail,
  CheckCircle2,
  AlertTriangle,
  Sprout,
  User,
  Calendar,
  Droplet,
  Package,
} from 'lucide-react';
import Logo from '../components/Logo';
import { LIQUID_MEDICINES, POWDER_MEDICINES } from '../data/medicines';
import { downloadPrescriptionPdf } from '../utils/pdfExport';
import { calculateDaysSinceSowing, calculateNextInspectionDate } from '../utils/storage';

export default function Prescription({
  t,
  farmer,
  lands,
  cropPlan,
  protectionPlan,
  prescriptions,
  onGeneratePrescription,
  emailService,
  onSendEmailPrescription,
}) {
  const [statusMsg, setStatusMsg] = useState('');

  const liquidProduct =
    LIQUID_MEDICINES.find((m) => m.id === protectionPlan?.selectedLiquidId) ||
    LIQUID_MEDICINES[0];
  const powderProduct =
    POWDER_MEDICINES.find((m) => m.id === protectionPlan?.selectedPowderId) ||
    POWDER_MEDICINES[0];

  const tankCalc = protectionPlan?.tankCalculation || {};
  const totalAcres = lands.reduce((sum, l) => sum + (Number(l.sizeAcres) || 0), 0);

  const includeLiquid =
    tankCalc.applicationMode === 'liquid' ||
    tankCalc.applicationMode === 'both' ||
    !tankCalc.applicationMode;
  const includePowder =
    tankCalc.applicationMode === 'powder' ||
    tankCalc.applicationMode === 'both' ||
    !tankCalc.applicationMode;

  const liquidPrice = includeLiquid ? Number(liquidProduct.priceAmount) || 0 : 0;
  const powderPrice = includePowder ? Number(powderProduct.priceAmount) || 0 : 0;
  const seedCost = (Number(cropPlan?.seedPrice) || 0) * (Number(cropPlan?.seedQuantityKg) || 1);
  const estimatedExpense = seedCost + liquidPrice + powderPrice;

  const currentCropAge = calculateDaysSinceSowing(cropPlan?.startingDate);
  const autoNextInspection = calculateNextInspectionDate(
    cropPlan?.startingDate,
    cropPlan?.endingDate
  );

  const buildReportObject = () => ({
    id: `RX-${Date.now().toString().slice(-6)}`,
    generatedAt: new Date().toISOString(),
    farmer: {
      name: farmer.name,
      email: farmer.email,
      mobile: farmer.mobile,
      location: `${farmer.village}, ${farmer.district}, ${farmer.state}`,
      landsSummary: lands
        .map((l) => `${l.name} (${l.sizeAcres} ac, ${l.soilType})`)
        .join('; '),
    },
    crop: {
      name: cropPlan.crop,
      variety: cropPlan.variety,
      hybridType: cropPlan.hybridType || 'Non-Hybrid',
      currentCropAge,
    },
    schedule: {
      startingDate: cropPlan.startingDate,
      endingDate: cropPlan.endingDate,
      nextInspectionDate: autoNextInspection || cropPlan.nextInspectionDate,
    },
    liquid: {
      included: includeLiquid,
      name: includeLiquid ? liquidProduct.nameEn : 'Not Selected',
      price: liquidPrice,
      instructions: includeLiquid ? liquidProduct.labelInstructionsEn : '—',
      tankSummary: includeLiquid
        ? `${tankCalc.tanksRequired || 0} × ${tankCalc.tankCapacity || 16} L (${
            tankCalc.totalWater || 0
          } L water) · Total: ${tankCalc.liquidTotalQuantity || 'Refer to approved product label'}`
        : '—',
    },
    powder: {
      included: includePowder,
      name: includePowder ? powderProduct.nameEn : 'Not Selected',
      price: powderPrice,
      instructions: includePowder ? powderProduct.labelInstructionsEn : '—',
      tankSummary: includePowder
        ? `${tankCalc.tanksRequired || 0} × ${tankCalc.tankCapacity || 16} L (${
            tankCalc.totalWater || 0
          } L water) · Total: ${tankCalc.powderTotalQuantity || 'Refer to approved product label'}`
        : '—',
    },
    summary: {
      totalAcres: Number(totalAcres.toFixed(2)),
      tanksCount: tankCalc.tanksRequired || 0,
      tankCapacity: tankCalc.tankCapacity || 16,
      tanksSummary: `${tankCalc.tanksRequired || 0} tanks (${tankCalc.tankCapacity || 16} L each, ${
        tankCalc.totalWater || 0
      } L total water)`,
      estimatedExpense,
    },
  });

  const [activeReport, setActiveReport] = useState(null);

  const handleGenerate = () => {
    const fresh = buildReportObject();
    setActiveReport(fresh);
    if (onGeneratePrescription) onGeneratePrescription(fresh);
    setStatusMsg(t.prescription.generatedMsg);
    setTimeout(() => setStatusMsg(''), 4000);
  };

  const report = activeReport || buildReportObject();

  const handleDownloadPdf = () => {
    downloadPrescriptionPdf(report);
    setStatusMsg(t.prescription.pdfDownloadedMsg);
    setTimeout(() => setStatusMsg(''), 3500);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendEmail = () => {
    if (!emailService?.configured) return;
    if (onSendEmailPrescription) onSendEmailPrescription(report);
    setStatusMsg(t.prescription.emailQueuedMsg);
    setTimeout(() => setStatusMsg(''), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Action Bar (hidden when printing) */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t.prescription.title}
          </h2>
          <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
            {t.prescription.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleGenerate}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm cursor-pointer"
          >
            <FileText className="h-4 w-4" />
            {t.prescription.btnGenerate}
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 px-4 py-2.5 text-xs sm:text-sm font-bold text-white cursor-pointer"
          >
            <Download className="h-4 w-4" />
            {t.prescription.btnDownloadPdf}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            {t.prescription.btnPrint}
          </button>

          <button
            type="button"
            onClick={handleSendEmail}
            disabled={!emailService?.configured}
            title={
              emailService?.configured
                ? t.prescription.btnSendEmail
                : t.prescription.emailNotConfiguredHint
            }
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2.5 text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300 cursor-pointer"
          >
            <Mail className="h-4 w-4" />
            {t.prescription.btnSendEmail}
          </button>
        </div>
      </div>

      {!emailService?.configured && (
        <div className="no-print flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900 px-4 py-2.5 text-xs font-medium text-slate-600 dark:text-slate-400">
          <Mail className="h-4 w-4 text-slate-500 shrink-0" />
          <span>{t.prescription.emailNotConfiguredHint}</span>
        </div>
      )}

      {statusMsg && (
        <div className="no-print flex items-center gap-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 px-4 py-2.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {statusMsg}
        </div>
      )}

      {/* Printable Agricultural Prescription Report */}
      <div className="print-only-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
        {/* Report Header */}
        <div className="bg-gradient-to-r from-emerald-700 to-green-700 p-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Logo className="h-12 w-12 shrink-0" />
            <div>
              <h3 className="text-xl font-extrabold tracking-tight">
                {t.appName} — {t.prescription.reportHeading}
              </h3>
              <p className="text-xs font-semibold text-emerald-100">
                {report.farmer.location}
              </p>
            </div>
          </div>
          <div className="text-xs sm:text-right space-y-0.5 text-emerald-50">
            <p className="font-extrabold text-sm">ID: {report.id}</p>
            <p className="font-semibold">{new Date(report.generatedAt).toLocaleString()}</p>
          </div>
        </div>

        <div className="p-6 space-y-6 text-sm">
          {/* Farmer Information & Crop Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
              <h4 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 border-b border-slate-100 dark:border-slate-800 pb-2">
                <User className="h-4 w-4" />
                {t.prescription.farmerInfoTitle}
              </h4>
              <div className="space-y-1.5 text-xs">
                <p>
                  <span className="font-bold text-slate-600 dark:text-slate-400">
                    {t.registration.farmerName}:{' '}
                  </span>
                  <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                    {report.farmer.name}
                  </span>
                </p>
                <p>
                  <span className="font-bold text-slate-600 dark:text-slate-400">
                    {t.registration.emailId}:{' '}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {report.farmer.email}
                  </span>
                </p>
                <p>
                  <span className="font-bold text-slate-600 dark:text-slate-400">
                    {t.registration.mobileNumber}:{' '}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {report.farmer.mobile}
                  </span>
                </p>
                <p>
                  <span className="font-bold text-slate-600 dark:text-slate-400">
                    {t.prescription.landDetails}:{' '}
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {report.summary.totalAcres} {t.common.acres}
                  </span>{' '}
                  <span className="text-slate-600 dark:text-slate-300 font-medium">
                    ({report.farmer.landsSummary || '—'})
                  </span>
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
              <h4 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 border-b border-slate-100 dark:border-slate-800 pb-2">
                <Sprout className="h-4 w-4" />
                {t.prescription.cropInfoTitle}
              </h4>
              <div className="space-y-1.5 text-xs">
                <p>
                  <span className="font-bold text-slate-600 dark:text-slate-400">
                    {t.prescription.cropName}:{' '}
                  </span>
                  <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                    {report.crop.name}
                  </span>
                </p>
                <p>
                  <span className="font-bold text-slate-600 dark:text-slate-400">
                    {t.prescription.seedVariety}:{' '}
                  </span>
                  <span className="font-extrabold text-slate-900 dark:text-white">
                    {report.crop.variety} ({report.crop.hybridType})
                  </span>
                </p>
                <p>
                  <span className="font-bold text-slate-600 dark:text-slate-400">
                    Starting Date:{' '}
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {report.schedule.startingDate || '—'}
                  </span>
                </p>
                <p>
                  <span className="font-bold text-slate-600 dark:text-slate-400">
                    Current Crop Age:{' '}
                  </span>
                  <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
                    {report.crop.currentCropAge} Days
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Crop Schedule */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
            <h4 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 border-b border-slate-100 dark:border-slate-800 pb-2">
              <Calendar className="h-4 w-4" />
              {t.prescription.cropScheduleTitle}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3">
                <p className="font-bold text-slate-600 dark:text-slate-400">Starting Date</p>
                <p className="font-extrabold text-sm text-slate-900 dark:text-white mt-0.5">
                  {report.schedule.startingDate || '—'}
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3">
                <p className="font-bold text-slate-600 dark:text-slate-400">Ending Date</p>
                <p className="font-extrabold text-sm text-slate-900 dark:text-white mt-0.5">
                  {report.schedule.endingDate || '—'}
                </p>
              </div>
              <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-3">
                <p className="font-bold text-emerald-800 dark:text-emerald-300">
                  Next Inspection Date (Every 15 Days)
                </p>
                <p className="font-extrabold text-sm text-emerald-900 dark:text-emerald-200 mt-0.5">
                  {report.schedule.nextInspectionDate || '—'}
                </p>
              </div>
            </div>
          </div>

          {/* Pesticide Information: Liquid & Powder Separate */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-sky-200 dark:border-sky-900/70 bg-sky-50/30 dark:bg-sky-950/20 p-4 space-y-2 text-xs">
              <h4 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-sky-900 dark:text-sky-300 border-b border-sky-100 dark:border-sky-900/60 pb-2">
                <Droplet className="h-4 w-4" />
                {t.prescription.liquidSectionTitle}
              </h4>
              <p>
                <span className="font-bold text-slate-600 dark:text-slate-400">
                  {t.prescription.pesticideName}:{' '}
                </span>
                <span className="font-extrabold text-slate-900 dark:text-white">
                  {report.liquid.name}
                </span>
              </p>
              <p>
                <span className="font-bold text-slate-600 dark:text-slate-400">
                  {t.prescription.productPrice}:{' '}
                </span>
                <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
                  ₹{report.liquid.price}
                </span>
              </p>
              <p>
                <span className="font-bold text-slate-600 dark:text-slate-400">
                  {t.prescription.labelInstructions}:{' '}
                </span>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {report.liquid.instructions}
                </span>
              </p>
              <p>
                <span className="font-bold text-slate-600 dark:text-slate-400">
                  {t.prescription.tankCalc}:{' '}
                </span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {report.liquid.tankSummary}
                </span>
              </p>
            </div>

            <div className="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/30 dark:bg-amber-950/20 p-4 space-y-2 text-xs">
              <h4 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-amber-900 dark:text-amber-300 border-b border-amber-100 dark:border-amber-900/60 pb-2">
                <Package className="h-4 w-4" />
                {t.prescription.powderSectionTitle}
              </h4>
              <p>
                <span className="font-bold text-slate-600 dark:text-slate-400">
                  {t.prescription.pesticideName}:{' '}
                </span>
                <span className="font-extrabold text-slate-900 dark:text-white">
                  {report.powder.name}
                </span>
              </p>
              <p>
                <span className="font-bold text-slate-600 dark:text-slate-400">
                  {t.prescription.productPrice}:{' '}
                </span>
                <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
                  ₹{report.powder.price}
                </span>
              </p>
              <p>
                <span className="font-bold text-slate-600 dark:text-slate-400">
                  {t.prescription.labelInstructions}:{' '}
                </span>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {report.powder.instructions}
                </span>
              </p>
              <p>
                <span className="font-bold text-slate-600 dark:text-slate-400">
                  {t.prescription.tankCalc}:{' '}
                </span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {report.powder.tankSummary}
                </span>
              </p>
            </div>
          </div>

          {/* Final Summary */}
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 space-y-2.5">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-emerald-900 dark:text-emerald-300">
              {t.prescription.finalSummaryTitle}
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
              <div>
                <p className="font-bold text-slate-600 dark:text-slate-400">
                  {t.prescription.farmerInfoTitle}
                </p>
                <p className="font-extrabold text-sm text-slate-900 dark:text-white mt-0.5">
                  {report.farmer.name}
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-600 dark:text-slate-400">
                  {t.prescription.totalLandLabel}
                </p>
                <p className="font-extrabold text-sm text-slate-900 dark:text-white mt-0.5">
                  {report.summary.totalAcres} {t.common.acres}
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-600 dark:text-slate-400">
                  {t.prescription.cropDetailsLabel}
                </p>
                <p className="font-extrabold text-sm text-slate-900 dark:text-white mt-0.5">
                  {report.crop.name} · {report.crop.variety} ({report.crop.currentCropAge} d)
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-600 dark:text-slate-400">
                  {t.prescription.numberOfTanks}
                </p>
                <p className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300 mt-0.5">
                  {report.summary.tanksCount} × {report.summary.tankCapacity} L
                </p>
              </div>
            </div>
          </div>

          {/* Safety Footer */}
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/20 p-3 text-xs font-semibold text-amber-950 dark:text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
            <p>{t.prescription.safetyDisclaimer}</p>
          </div>
        </div>
      </div>

      {/* Saved Prescriptions History */}
      {prescriptions && prescriptions.length > 0 && (
        <div className="no-print rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">
            {t.prescription.historyTitle} ({prescriptions.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {prescriptions.slice(0, 6).map((rx) => (
              <button
                key={rx.id}
                type="button"
                onClick={() => setActiveReport(rx)}
                className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                  report.id === rx.id
                    ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/30'
                    : 'border-slate-200 dark:border-slate-800 hover:border-emerald-400'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">{rx.id}</span>
                  <span className="text-slate-400">
                    {new Date(rx.generatedAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {rx.crop.name} · {rx.crop.variety}
                </p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {rx.summary.totalAcres} ac · {rx.summary.tanksCount} tanks · ₹{rx.summary.estimatedExpense}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
