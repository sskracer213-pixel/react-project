import React, { useState } from 'react';
import {
  UserCheck,
  Mail,
  PlusCircle,
  CheckCircle2,
  Info,
  MapPin,
  Edit3,
  Trash2,
  Check,
  X,
} from 'lucide-react';
import { CROP_CATEGORIES, SOIL_TYPES, WATER_SOURCES } from '../data/crops';

export default function FarmerRegistration({
  t,
  farmer,
  onSaveFarmer,
  lands,
  onAddLand,
  onUpdateLand,
  onDeleteLand,
  emailPrefs,
  onSaveEmailPrefs,
}) {
  const [form, setForm] = useState({
    name: farmer.name || '',
    mobile: farmer.mobile || '',
    email: farmer.email || '',
    village: farmer.village || '',
    district: farmer.district || '',
    state: farmer.state || '',
  });
  const [profileNotice, setProfileNotice] = useState('');

  const [landForm, setLandForm] = useState({
    sizeAcres: lands[0]?.sizeAcres ? String(lands[0].sizeAcres) : '2.0',
    soilType: SOIL_TYPES[0].id,
    waterSource: WATER_SOURCES[0].id,
    currentCrop: lands[0]?.currentCrop || CROP_CATEGORIES[0].nameEn,
  });
  const [landNotice, setLandNotice] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({});

  const [prefs, setPrefs] = useState(emailPrefs);
  const [prefsNotice, setPrefsNotice] = useState('');

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.mobile.trim() || !form.email.trim()) return;
    onSaveFarmer({
      ...farmer,
      ...form,
      updatedAt: new Date().toISOString(),
    });
    setProfileNotice(t.registration.profileSavedMsg);
    setTimeout(() => setProfileNotice(''), 4000);
  };

  const handleAddLandSubmit = (e) => {
    e.preventDefault();
    const acres = parseFloat(landForm.sizeAcres);
    if (!Number.isFinite(acres) || acres <= 0) return;

    onAddLand({
      name: `${landForm.currentCrop} (${acres} Acres)`,
      sizeAcres: acres,
      soilType: landForm.soilType,
      waterSource: landForm.waterSource,
      currentCrop: landForm.currentCrop,
      village: form.village || farmer.village,
      district: form.district || farmer.district,
      state: form.state || farmer.state,
    });
    setLandNotice(t.registration.landAddedMsg);
    setTimeout(() => setLandNotice(''), 4000);
  };

  const startEdit = (land) => {
    setEditingId(land.id);
    setEditDraft({ ...land });
  };

  const saveEdit = () => {
    const acres = parseFloat(editDraft.sizeAcres);
    if (!Number.isFinite(acres) || acres <= 0) return;
    onUpdateLand({ ...editDraft, sizeAcres: acres });
    setEditingId(null);
  };

  const handlePrefsSubmit = (e) => {
    e.preventDefault();
    onSaveEmailPrefs(prefs);
    setPrefsNotice(t.registration.prefsSavedMsg);
    setTimeout(() => setPrefsNotice(''), 4000);
  };

  const activePrefLabels = [
    prefs.registrationAlerts && t.registration.prefRegistration,
    prefs.cropAnalysisAlerts && t.registration.prefCropAnalysis,
    prefs.treatmentReminders && t.registration.prefTreatment,
    prefs.landManagementAlerts && t.registration.prefLand,
    prefs.weatherAdvisories && t.registration.prefWeather,
  ].filter(Boolean);

  const totalAcres = lands.reduce((sum, l) => sum + (Number(l.sizeAcres) || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.registration.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {t.registration.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Farmer Registration Form */}
        <form
          onSubmit={handleProfileSubmit}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4"
        >
          <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800">
            <UserCheck className="h-5 w-5 text-emerald-600" />
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.registration.profileCardTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t.registration.farmerName} *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t.registration.mobileNumber} *
              </label>
              <input
                type="tel"
                required
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t.registration.emailId} *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t.registration.village} *
              </label>
              <input
                type="text"
                required
                value={form.village}
                onChange={(e) => setForm({ ...form, village: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t.registration.district} *
              </label>
              <input
                type="text"
                required
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t.registration.state} *
              </label>
              <input
                type="text"
                required
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {profileNotice && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {profileNotice}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            {t.registration.saveProfile}
          </button>
        </form>

        {/* Land Details Form (Auto-reused across Seeds, Medicine, Tank Calculator, Prescription) */}
        <form
          onSubmit={handleAddLandSubmit}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-5 w-5 text-emerald-600" />
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {t.registration.addLandTitle}
              </h3>
            </div>
            <span className="rounded-full bg-emerald-100 dark:bg-emerald-950/70 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              {lands.length} ({totalAcres.toFixed(2)} ac)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t.registration.landSize} *
              </label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                required
                value={landForm.sizeAcres}
                onChange={(e) => setLandForm({ ...landForm, sizeAcres: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t.registration.currentCrop} *
              </label>
              <select
                value={landForm.currentCrop}
                onChange={(e) => setLandForm({ ...landForm, currentCrop: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              >
                {CROP_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.nameEn}>
                    {c.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t.registration.soilType}
              </label>
              <select
                value={landForm.soilType}
                onChange={(e) => setLandForm({ ...landForm, soilType: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              >
                {SOIL_TYPES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t.registration.waterSource}
              </label>
              <select
                value={landForm.waterSource}
                onChange={(e) => setLandForm({ ...landForm, waterSource: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              >
                {WATER_SOURCES.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.labelEn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {landNotice && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {landNotice}
            </div>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            <PlusCircle className="h-4 w-4" />
            {t.registration.addLandBtn}
          </button>
        </form>
      </div>

      {/* Saved Land Details Table (Inline edit/delete right inside Registration) */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.registration.registeredLandsTitle}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Editing or adding land here automatically updates Seeds, Medicine Treatment, and Tank Calculator.
            </p>
          </div>
          <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            Total: {totalAcres.toFixed(2)} Acres
          </span>
        </div>

        {lands.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">
            No land details saved yet. Add your land details above.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-xs uppercase text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">{t.registration.currentCrop}</th>
                  <th className="px-4 py-3">{t.registration.landSize}</th>
                  <th className="px-4 py-3">{t.registration.soilType}</th>
                  <th className="px-4 py-3">{t.registration.waterSource}</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {lands.map((land) => {
                  const isEditing = editingId === land.id;
                  return (
                    <tr key={land.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-900 dark:text-white">
                          {land.village}, {land.district}
                        </p>
                        <p className="text-xs text-slate-500">{land.state}</p>
                      </td>
                      <td className="px-4 py-3">
                        {isEditing ? (
                          <select
                            value={editDraft.currentCrop}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, currentCrop: e.target.value })
                            }
                            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 py-1 text-sm"
                          >
                            {CROP_CATEGORIES.map((c) => (
                              <option key={c.id} value={c.nameEn}>
                                {c.nameEn}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="inline-flex rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                            {land.currentCrop}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                        {isEditing ? (
                          <input
                            type="number"
                            step="0.1"
                            min="0.1"
                            value={editDraft.sizeAcres}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, sizeAcres: e.target.value })
                            }
                            className="w-24 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 py-1 text-sm"
                          />
                        ) : (
                          `${land.sizeAcres} Acres`
                        )}
                      </td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                        {isEditing ? (
                          <select
                            value={editDraft.soilType}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, soilType: e.target.value })
                            }
                            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 py-1 text-sm"
                          >
                            {SOIL_TYPES.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.labelEn}
                              </option>
                            ))}
                          </select>
                        ) : (
                          land.soilType
                        )}
                      </td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                        {isEditing ? (
                          <select
                            value={editDraft.waterSource}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, waterSource: e.target.value })
                            }
                            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 py-1 text-sm"
                          >
                            {WATER_SOURCES.map((w) => (
                              <option key={w.id} value={w.id}>
                                {w.labelEn}
                              </option>
                            ))}
                          </select>
                        ) : (
                          land.waterSource
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {isEditing ? (
                            <>
                              <button
                                type="button"
                                onClick={saveEdit}
                                aria-label="Save land edit"
                                className="rounded-lg bg-emerald-600 p-1.5 text-white hover:bg-emerald-700 cursor-pointer"
                              >
                                <Check className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                aria-label="Cancel land edit"
                                className="rounded-lg border border-slate-300 dark:border-slate-700 p-1.5 text-slate-600 dark:text-slate-300 cursor-pointer"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => startEdit(land)}
                                aria-label="Edit land"
                                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-emerald-600 cursor-pointer"
                              >
                                <Edit3 className="h-4 w-4" />
                              </button>
                              {lands.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => onDeleteLand(land.id)}
                                  aria-label="Delete land"
                                  className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-600 cursor-pointer"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Simulated Email Settings & Live Sample Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handlePrefsSubmit}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <Mail className="h-5 w-5 text-emerald-600" />
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {t.registration.emailSettingsTitle}
              </h3>
            </div>
            <span className="rounded-full bg-amber-100 dark:bg-amber-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
              {t.common.simulatedEmailBadge}
            </span>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900/60 p-3 text-xs text-sky-900 dark:text-sky-200">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-sky-600 dark:text-sky-400" />
            <p>{t.registration.emailDisclaimer}</p>
          </div>

          <div className="space-y-2.5">
            {[
              { key: 'registrationAlerts', label: t.registration.prefRegistration },
              { key: 'cropAnalysisAlerts', label: t.registration.prefCropAnalysis },
              { key: 'treatmentReminders', label: t.registration.prefTreatment },
              { key: 'landManagementAlerts', label: t.registration.prefLand },
              { key: 'weatherAdvisories', label: t.registration.prefWeather },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-center justify-between rounded-xl border border-slate-200/70 dark:border-slate-800 px-3.5 py-2.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <span className="text-sm text-slate-800 dark:text-slate-200">{item.label}</span>
                <input
                  type="checkbox"
                  checked={Boolean(prefs[item.key])}
                  onChange={(e) => setPrefs({ ...prefs, [item.key]: e.target.checked })}
                  className="h-4 w-4 accent-emerald-600 rounded cursor-pointer"
                />
              </label>
            ))}
          </div>

          {prefsNotice && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {prefsNotice}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            {t.registration.savePrefsBtn}
          </button>
        </form>

        {/* Simulated Email Preview Box */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.registration.previewCardTitle}
            </h3>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              HTML Preview
            </span>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-3 text-sm">
            <div className="border-b border-slate-200 dark:border-slate-700 pb-2 space-y-1 text-xs">
              <p>
                <span className="font-semibold text-slate-500 dark:text-slate-400">
                  {t.registration.toLabel}:{' '}
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {form.email || farmer.email}
                </span>
              </p>
              <p>
                <span className="font-semibold text-slate-500 dark:text-slate-400">
                  {t.registration.subjectLabel}:{' '}
                </span>
                <span className="font-medium text-emerald-700 dark:text-emerald-400">
                  {`[Smart Farmer Preview] ${form.name || farmer.name} - Farm Digest`}
                </span>
              </p>
            </div>

            <div className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <p className="font-semibold">{`Hello ${form.name || farmer.name},`}</p>
              <p>
                {`Your profile in ${form.village}, ${form.district} currently tracks ${lands.length} registered agricultural land(s) totaling ${totalAcres.toFixed(2)} Acres.`}
              </p>
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">
                  Enabled Preview Categories:
                </p>
                <ul className="list-disc pl-5 space-y-0.5">
                  {activePrefLabels.length > 0 ? (
                    activePrefLabels.map((lbl) => <li key={lbl}>{lbl}</li>)
                  ) : (
                    <li>No categories enabled</li>
                  )}
                </ul>
              </div>
              <p className="pt-2 text-[11px] italic text-slate-500 dark:text-slate-400">
                {t.registration.emailDisclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
