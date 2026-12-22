"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink, Loader2, Plus } from "lucide-react";
import { createPropertyDraftAction } from "../../../../services/custom/property.service";

export function DashboardQuickActions() {
  const router = useRouter();
  const [isCreatingDraft, setIsCreatingDraft] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddProperty = async () => {
    if (isCreatingDraft) return;
    setIsCreatingDraft(true);
    setError(null);

    try {
      const res = await createPropertyDraftAction();
      if (res.success && res.data?.id) {
        try {
          sessionStorage.setItem(
            `bts_property_draft_${res.data.id}`,
            JSON.stringify(res.data)
          );
        } catch {
          // Ignore storage quota errors
        }
        router.push(
          `/dashboard/properties/${encodeURIComponent(res.data.id)}/edit`
        );
        return;
      }

      setError(res.message || "Failed to create property draft.");
    } catch {
      setError("Failed to create property draft. Please try again.");
    } finally {
      setIsCreatingDraft(false);
    }
  };

  return (
    <div className="flex flex-col items-stretch gap-2 sm:items-end">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleAddProperty}
          disabled={isCreatingDraft}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1648] px-4 py-2 text-[13.5px] font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-colors hover:bg-[#0B1648]/90 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isCreatingDraft ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Plus className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{isCreatingDraft ? "Creating Draft..." : "Add Property"}</span>
        </button>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-[13.5px] font-medium text-[#0B1648] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-slate-300 hover:bg-slate-50"
        >
          <span>View Live Site</span>
          <ExternalLink className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
        </a>
      </div>

      {error && (
        <p className="text-[12px] font-medium text-[#C81E2B]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
