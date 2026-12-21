"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Cloud,
  Loader2,
  PlugZap,
  RefreshCw,
  Save,
  X,
} from "lucide-react";
import {
  getCloudinarySettings,
  testCloudinaryConnection,
  updateCloudinarySettings,
} from "../../../../services/core/cloudinary-settings.service";
import type {
  CloudinaryConfigSource,
  ICloudinarySettings,
} from "../../../../types/system.types";
import { FormInput } from "../../../common/form/FormInput";
import { FormPasswordInput } from "../../../common/form/FormPasswordInput";

interface ISourceBadgeConfig {
  label: string;
  className: string;
  dotClassName: string;
}

const SOURCE_BADGE_MAP: Record<CloudinaryConfigSource, ISourceBadgeConfig> = {
  database: {
    label: "Connected via Dashboard",
    className:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300",
    dotClassName: "bg-emerald-500",
  },
  env: {
    label: "Using Server .env",
    className:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/60 dark:bg-blue-950/50 dark:text-blue-300",
    dotClassName: "bg-blue-500",
  },
  unconfigured: {
    label: "Not Configured",
    className:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/50 dark:text-amber-300",
    dotClassName: "bg-amber-500",
  },
};

interface IFormState {
  cloudName: string;
  defaultFolder: string;
  apiKey: string;
  apiSecret: string;
  isEnabled: boolean;
  hasApiSecret: boolean;
  source: CloudinaryConfigSource;
}

const INITIAL_FORM_STATE: IFormState = {
  cloudName: "",
  defaultFolder: "",
  apiKey: "",
  apiSecret: "",
  isEnabled: false,
  hasApiSecret: false,
  source: "unconfigured",
};

function mapSettingsToForm(data: ICloudinarySettings): IFormState {
  return {
    cloudName: data.cloudName ?? "",
    defaultFolder: data.defaultFolder ?? "",
    apiKey: data.apiKey ?? "",
    apiSecret: "",
    isEnabled: Boolean(data.isEnabled),
    hasApiSecret: Boolean(data.hasApiSecret),
    source: data.source ?? "unconfigured",
  };
}

function CloudinarySettingsSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading Cloudinary settings"
      className="animate-pulse rounded-xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-lg bg-slate-200 dark:bg-slate-800" />
          <div className="space-y-2">
            <div className="h-4 w-40 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 w-72 rounded bg-slate-100 dark:bg-slate-800/70" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-6 w-36 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="h-8 w-24 rounded-lg bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>

      <div className="mt-6 grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="space-y-2">
            <div className="h-3.5 w-28 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-10 w-full rounded-lg bg-slate-100 dark:bg-slate-800/70" />
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
        <div className="h-9 w-36 rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="h-9 w-32 rounded-lg bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  );
}

export function CloudinarySettingsCard() {
  const [form, setForm] = useState<IFormState>(INITIAL_FORM_STATE);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [testBanner, setTestBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const applySettingsResponse = useCallback(
    (res: Awaited<ReturnType<typeof getCloudinarySettings>>) => {
      if (res.success && res.data) {
        setForm(mapSettingsToForm(res.data));
        setLoadError(null);
      } else {
        setLoadError(res.message || "Failed to load Cloudinary settings.");
      }
    },
    []
  );

  useEffect(() => {
    let active = true;
    getCloudinarySettings()
      .then((res) => {
        if (!active) return;
        applySettingsResponse(res);
      })
      .catch(() => {
        if (!active) return;
        setLoadError(
          "Unable to reach the server while loading Cloudinary settings."
        );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [applySettingsResponse]);

  const handleRetry = async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const res = await getCloudinarySettings();
      applySettingsResponse(res);
    } catch {
      setLoadError("Unable to reach the server while loading Cloudinary settings.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestBanner(null);

    try {
      const payload = {
        ...(form.cloudName.trim() ? { cloudName: form.cloudName.trim() } : {}),
        ...(form.apiKey.trim() ? { apiKey: form.apiKey.trim() } : {}),
        ...(form.apiSecret.trim() ? { apiSecret: form.apiSecret.trim() } : {}),
        ...(form.defaultFolder.trim()
          ? { defaultFolder: form.defaultFolder.trim() }
          : {}),
      };

      const res = await testCloudinaryConnection(payload);
      if (res.success && res.data?.ok) {
        setTestBanner({
          type: "success",
          text: `Connected to ${res.data.cloudName}`,
        });
      } else if (res.data && !res.data.ok) {
        setTestBanner({
          type: "error",
          text: res.data.message || "Cloudinary connection test failed.",
        });
      } else {
        setTestBanner({
          type: "error",
          text: res.message || "Cloudinary connection test failed.",
        });
      }
    } catch {
      setTestBanner({
        type: "error",
        text: "Failed to connect to the server while testing Cloudinary.",
      });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTestBanner(null);

    try {
      const payload = {
        cloudName: form.cloudName.trim(),
        apiKey: form.apiKey.trim(),
        ...(form.apiSecret.trim() ? { apiSecret: form.apiSecret.trim() } : {}),
        defaultFolder: form.defaultFolder.trim(),
        isEnabled: form.isEnabled,
      };

      const res = await updateCloudinarySettings(payload);
      if (res.success && res.data) {
        setForm(mapSettingsToForm(res.data));
        showToast(
          "success",
          res.message || "Cloudinary settings saved successfully."
        );
      } else {
        showToast(
          "error",
          res.message || "Failed to save Cloudinary settings."
        );
      }
    } catch {
      showToast(
        "error",
        "An unexpected error occurred while saving Cloudinary settings."
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <CloudinarySettingsSkeleton />;
  }

  if (loadError) {
    return (
      <div className="rounded-xl border border-red-200 bg-white p-6 shadow-xs dark:border-red-900/60 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C81E2B]" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Could not load Cloudinary settings
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {loadError}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void handleRetry()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  const badge = SOURCE_BADGE_MAP[form.source];

  return (
    <>
      <form
        onSubmit={handleSave}
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
      >
        {/* Header Row */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1648] text-white dark:bg-slate-800">
              <Cloud className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-[#0B1648] dark:text-slate-100">
                Cloudinary Storage
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Manage image &amp; floor-plan CDN uploads directly from the
                dashboard.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${badge.className}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${badge.dotClassName}`}
                aria-hidden="true"
              />
              {badge.label}
            </span>

            <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800/60">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {form.isEnabled ? "Enabled" : "Disabled"}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={form.isEnabled}
                aria-label="Enable or disable Cloudinary storage"
                onClick={() =>
                  setForm((prev) => ({ ...prev, isEnabled: !prev.isEnabled }))
                }
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#0B1648]/20 ${
                  form.isEnabled
                    ? "bg-emerald-500"
                    : "bg-slate-300 dark:bg-slate-600"
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                    form.isEnabled ? "translate-x-5" : "translate-x-1"
                  }`}
                />
              </button>
            </label>
          </div>
        </div>

        {/* 2-Column Form */}
        <div className="mt-6 grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2">
          <FormInput
            label="Cloud Name"
            type="text"
            required
            placeholder="e.g. bts-developers"
            value={form.cloudName}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, cloudName: e.target.value }))
            }
          />

          <FormInput
            label="Default Upload Folder"
            type="text"
            placeholder="bts-developers"
            value={form.defaultFolder}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, defaultFolder: e.target.value }))
            }
          />

          <FormInput
            label="API Key"
            type="text"
            required
            placeholder="Enter Cloudinary API key"
            value={form.apiKey}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, apiKey: e.target.value }))
            }
          />

          <FormPasswordInput
            label="API Secret"
            autoComplete="new-password"
            placeholder={
              form.hasApiSecret
                ? "•••••••••••• (Leave blank to keep existing)"
                : "Enter Cloudinary API secret"
            }
            value={form.apiSecret}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, apiSecret: e.target.value }))
            }
          />
        </div>

        {/* Inline Test Connection Status Banner */}
        {testBanner && (
          <div
            role="status"
            className={`mt-5 flex max-w-3xl items-center gap-2.5 rounded-lg border px-4 py-3 text-[13px] font-medium ${
              testBanner.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                : "border-red-200 bg-red-50 text-[#C81E2B] dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
            }`}
          >
            {testBanner.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{testBanner.text}</span>
          </div>
        )}

        {/* Action Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
          <button
            type="button"
            disabled={isTesting || isSaving}
            onClick={() => void handleTestConnection()}
            aria-busy={isTesting}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-[13.5px] font-medium text-[#0B1648] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#0B1648]/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            {isTesting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <PlugZap className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isTesting ? "Testing..." : "Test Connection"}</span>
          </button>

          <button
            type="submit"
            disabled={isSaving || isTesting}
            aria-busy={isSaving}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1648] px-4 py-2 text-[13.5px] font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.08)] transition-colors hover:bg-[#0B1648]/90 focus:outline-none focus:ring-2 focus:ring-[#0B1648]/30 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isSaving ? "Saving..." : "Save Settings"}</span>
          </button>
        </div>
      </form>

      {/* Toast Notification */}
      {toast && (
        <div
          role={toast.type === "error" ? "alert" : "status"}
          className={`fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-xl border px-4 py-3 text-[13px] font-medium shadow-lg ${
            toast.type === "success"
              ? "border-emerald-200 bg-white text-emerald-700 dark:border-emerald-900/60 dark:bg-slate-900 dark:text-emerald-300"
              : "border-red-200 bg-white text-[#C81E2B] dark:border-red-900/60 dark:bg-slate-900 dark:text-red-300"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span className="flex-1">{toast.text}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="rounded p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}
