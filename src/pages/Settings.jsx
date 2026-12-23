import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  RotateCcw,
  CheckCircle2,
  Palette,
  Cpu,
  Mail,
} from 'lucide-react';
import ThemeSwitcher from '../components/ThemeSwitcher';

export default function Settings({
  t,
  theme,
  onToggleTheme,
  apiConfig,
  onSaveApiConfig,
  emailService,
  onSaveEmailService,
  onResetDemoData,
}) {
  const [endpointUrl, setEndpointUrl] = useState(apiConfig?.endpointUrl || '');
  const [emailConfigured, setEmailConfigured] = useState(Boolean(emailService?.configured));
  const [emailWebhook, setEmailWebhook] = useState(emailService?.endpointUrl || '');
  const [emailSavedNotice, setEmailSavedNotice] = useState('');
  const [savedNotice, setSavedNotice] = useState('');
  const [resetNotice, setResetNotice] = useState('');

  const handleSaveApi = (e) => {
    e.preventDefault();
    onSaveApiConfig({
      ...apiConfig,
      endpointUrl: endpointUrl.trim(),
    });
    setSavedNotice('Saved!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleSaveEmailService = (e) => {
    e.preventDefault();
    if (onSaveEmailService) {
      onSaveEmailService({
        ...emailService,
        configured: emailConfigured,
        endpointUrl: emailWebhook.trim(),
        providerName: emailConfigured ? 'Configured Webhook / Mail Adapter' : 'Not Configured',
      });
    }
    setEmailSavedNotice('Email service configuration saved!');
    setTimeout(() => setEmailSavedNotice(''), 3000);
  };

  const handleReset = () => {
    onResetDemoData();
    setResetNotice(t.settings.resetConfirm);
    setTimeout(() => setResetNotice(''), 4000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.settings.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {t.settings.subtitle}
        </p>
      </div>

      {/* Appearance */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <Palette className="h-5 w-5 text-emerald-600" />
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.settings.appearanceTitle}
          </h3>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-2">
          <div className="flex items-center gap-2.5">
            <SettingsIcon className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {t.settings.themeLabel}
            </span>
          </div>
          <ThemeSwitcher theme={theme} onToggle={onToggleTheme} t={t} />
        </div>
      </div>

      {/* Email Service Configuration */}
      <form
        onSubmit={handleSaveEmailService}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4"
      >
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <Mail className="h-5 w-5 text-emerald-600" />
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Email Service Configuration (Prescription Dispatch)
          </h3>
        </div>

        <label className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 p-3.5 cursor-pointer">
          <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
            Enable External Email Service (Unlocks Send Email in Prescription)
          </span>
          <input
            type="checkbox"
            checked={emailConfigured}
            onChange={(e) => setEmailConfigured(e.target.checked)}
            className="h-4 w-4 accent-emerald-600 rounded cursor-pointer"
          />
        </label>

        {emailConfigured && (
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Email Webhook / Relay Endpoint URL
            </label>
            <input
              type="url"
              placeholder="https://your-email-relay.example/send"
              value={emailWebhook}
              onChange={(e) => setEmailWebhook(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
            />
          </div>
        )}

        {emailSavedNotice && (
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            {emailSavedNotice}
          </div>
        )}

        <button
          type="submit"
          className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-sm font-semibold text-white cursor-pointer"
        >
          {t.common.save}
        </button>
      </form>

      {/* AI Endpoint Configuration */}
      <form
        onSubmit={handleSaveApi}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4"
      >
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <Cpu className="h-5 w-5 text-emerald-600" />
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.settings.apiTitle}
          </h3>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          {t.settings.apiDesc}
        </p>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.settings.endpointLabel}
          </label>
          <input
            type="url"
            value={endpointUrl}
            onChange={(e) => setEndpointUrl(e.target.value)}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
          />
        </div>

        {savedNotice && (
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            {savedNotice}
          </div>
        )}

        <button
          type="submit"
          className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-sm font-semibold text-white cursor-pointer"
        >
          {t.settings.saveApi}
        </button>
      </form>

      {/* LocalStorage Reset */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          {t.settings.dataTitle}
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          {t.settings.dataDesc}
        </p>

        {resetNotice && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 p-3 text-xs font-medium text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            {resetNotice}
          </div>
        )}

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 rounded-xl border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 px-4 py-2.5 text-sm font-semibold text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/50 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          {t.settings.resetDemo}
        </button>
      </div>
    </div>
  );
}
