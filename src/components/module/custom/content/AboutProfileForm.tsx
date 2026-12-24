"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { aboutData } from "../../../../data/aboutData";
import { updateAboutContentAction } from "../../../../services/custom/content.service";
import type {
  IAboutContent,
  ICorporateOwner,
  ICorporateStat,
  ICorporateStatement,
} from "../../../../types/content.types";
import { FormInput } from "../../../common/form/FormInput";
import { SubmitButton } from "../../../common/form/SubmitButton";

const fallbackOwner = (owner?: ICorporateOwner): ICorporateOwner => ({
  nameEn: owner?.nameEn?.trim() || aboutData.owner.nameEn,
  nameBn: owner?.nameBn?.trim() || aboutData.owner.nameBn,
  roleEn: owner?.roleEn?.trim() || aboutData.owner.roleEn,
  roleBn: owner?.roleBn?.trim() || aboutData.owner.roleBn,
  image: owner?.image?.trim() || aboutData.owner.image,
  quoteEn: owner?.quoteEn?.trim() || aboutData.owner.quoteEn,
  quoteBn: owner?.quoteBn?.trim() || aboutData.owner.quoteBn,
  bioEn: owner?.bioEn?.trim() || aboutData.owner.bioEn,
  bioBn: owner?.bioBn?.trim() || aboutData.owner.bioBn,
});

const fallbackStatement = (
  statement: ICorporateStatement | undefined,
  defaults: { titleEn: string; titleBn: string; textEn: string; textBn: string }
): ICorporateStatement => ({
  titleEn: statement?.titleEn?.trim() || defaults.titleEn,
  titleBn: statement?.titleBn?.trim() || defaults.titleBn,
  textEn: statement?.textEn?.trim() || defaults.textEn,
  textBn: statement?.textBn?.trim() || defaults.textBn,
});

export interface AboutProfileFormProps {
  initialAbout: IAboutContent | null;
  onSaved: (updated: IAboutContent, message: string) => void;
  onError: (message: string) => void;
}

export function AboutProfileForm({
  initialAbout,
  onSaved,
  onError,
}: AboutProfileFormProps) {
  const router = useRouter();
  const [stats, setStats] = useState<ICorporateStat[]>(
    initialAbout?.stats && initialAbout.stats.length > 0
      ? initialAbout.stats
      : aboutData.stats
  );
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const cleanedStats = stats.map((stat) => ({
      valueEn: stat.valueEn.trim(),
      valueBn: stat.valueBn.trim(),
      labelEn: stat.labelEn.trim(),
      labelBn: stat.labelBn.trim(),
    }));

    const hasIncomplete = cleanedStats.some(
      (s) => !s.valueEn || !s.valueBn || !s.labelEn || !s.labelBn
    );
    if (hasIncomplete) {
      onError(
        "Every stat must have Value (EN), Value (BN), Label (EN), and Label (BN) filled in."
      );
      return;
    }

    setIsSaving(true);
    try {
      const res = await updateAboutContentAction({
        owner: fallbackOwner(initialAbout?.owner),
        mission: fallbackStatement(initialAbout?.mission, aboutData.mission),
        vision: fallbackStatement(initialAbout?.vision, aboutData.vision),
        stats: cleanedStats,
        coreValues: initialAbout?.coreValues ?? [],
        qualityStandards: initialAbout?.qualityStandards ?? [],
      });

      if (!res.success || !res.data) {
        onError(res.message || "Failed to update company stats.");
        return;
      }

      setStats(res.data.stats ?? cleanedStats);
      onSaved(res.data, "Company stats updated successfully.");
      router.refresh();
    } catch {
      onError("Unexpected error while updating company stats.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#0B1648]">
              Company Stats ({stats.length})
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Displayed dynamically on the public About page in both English and Bangla.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setStats((prev) => [
                ...prev,
                { valueEn: "", valueBn: "", labelEn: "", labelBn: "" },
              ])
            }
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1648] hover:bg-slate-50"
          >
            <Plus className="h-3.5 w-3.5" /> Add Stat
          </button>
        </div>

        {stats.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
            No stats added yet. Click &ldquo;Add Stat&rdquo; to create your first company metric.
          </div>
        ) : (
          <div className="space-y-3">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-5"
              >
                <FormInput
                  label="Value (EN)"
                  required
                  value={stat.valueEn}
                  placeholder="e.g. 19+ Years"
                  onChange={(e) => {
                    const next = [...stats];
                    next[idx] = { ...next[idx], valueEn: e.target.value };
                    setStats(next);
                  }}
                />
                <FormInput
                  label="Value (BN)"
                  required
                  value={stat.valueBn}
                  placeholder="যেমন: ১৯+ বছর"
                  onChange={(e) => {
                    const next = [...stats];
                    next[idx] = { ...next[idx], valueBn: e.target.value };
                    setStats(next);
                  }}
                />
                <FormInput
                  label="Label (EN)"
                  required
                  value={stat.labelEn}
                  placeholder="e.g. Real Estate Experience"
                  onChange={(e) => {
                    const next = [...stats];
                    next[idx] = { ...next[idx], labelEn: e.target.value };
                    setStats(next);
                  }}
                />
                <FormInput
                  label="Label (BN)"
                  required
                  value={stat.labelBn}
                  placeholder="যেমন: দীর্ঘ বাস্তব অভিজ্ঞতা"
                  onChange={(e) => {
                    const next = [...stats];
                    next[idx] = { ...next[idx], labelBn: e.target.value };
                    setStats(next);
                  }}
                />
                <div className="flex items-end justify-end">
                  <button
                    type="button"
                    onClick={() => setStats(stats.filter((_, i) => i !== idx))}
                    className="rounded-lg p-2 text-[#C81E2B] hover:bg-red-50"
                    aria-label="Remove stat"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <SubmitButton
          isLoading={isSaving}
          loadingText="Saving Stats..."
          className="bg-[#0B1648] px-6 text-white hover:bg-[#0B1648]/90"
        >
          Save Company Stats
        </SubmitButton>
      </div>
    </form>
  );
}
