"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { updateAboutContentAction } from "../../../../services/custom/content.service";
import type {
  IAboutContent,
  ICorporateOwner,
  ICorporateStat,
  ICorporateStatement,
  ICorporateValueItem,
} from "../../../../types/content.types";
import { FormInput } from "../../../common/form/FormInput";
import { SubmitButton } from "../../../common/form/SubmitButton";
import { ImageUploadField } from "../properties/ImageUploadField";

const EMPTY_OWNER: ICorporateOwner = {
  nameEn: "",
  nameBn: "",
  roleEn: "",
  roleBn: "",
  image: "",
  quoteEn: "",
  quoteBn: "",
  bioEn: "",
  bioBn: "",
};

const EMPTY_STATEMENT: ICorporateStatement = {
  titleEn: "",
  titleBn: "",
  textEn: "",
  textBn: "",
};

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
  const [owner, setOwner] = useState<ICorporateOwner>(
    initialAbout?.owner ?? EMPTY_OWNER
  );
  const [mission, setMission] = useState<ICorporateStatement>(
    initialAbout?.mission ?? EMPTY_STATEMENT
  );
  const [vision, setVision] = useState<ICorporateStatement>(
    initialAbout?.vision ?? EMPTY_STATEMENT
  );
  const [stats, setStats] = useState<ICorporateStat[]>(
    initialAbout?.stats ?? []
  );
  const [coreValues, setCoreValues] = useState<ICorporateValueItem[]>(
    initialAbout?.coreValues ?? []
  );
  const [qualityStandards, setQualityStandards] = useState<
    ICorporateValueItem[]
  >(initialAbout?.qualityStandards ?? []);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!owner.nameEn.trim() || !owner.nameBn.trim() || !owner.image.trim()) {
      onError("Owner Name (EN/BN) and Photo URL are required.");
      return;
    }

    setIsSaving(true);
    try {
      const res = await updateAboutContentAction({
        owner,
        mission,
        vision,
        stats,
        coreValues,
        qualityStandards,
      });

      if (!res.success || !res.data) {
        onError(res.message || "Failed to update corporate profile.");
        return;
      }

      onSaved(res.data, "Corporate profile & About content updated.");
    } catch {
      onError("Unexpected error while updating corporate profile.");
    } finally {
      setIsSaving(false);
    }
  };

  const textareaCls =
    "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1648] focus:outline-none focus:ring-2 focus:ring-[#0B1648]/20";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Owner Profile */}
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
        <h3 className="text-base font-bold text-[#0B1648]">
          Leadership / Owner Profile
        </h3>
        <ImageUploadField
          label="Owner Portrait"
          variant="portrait"
          required
          value={owner.image}
          onChange={(url) => setOwner((p) => ({ ...p, image: url }))}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormInput
            label="Owner Name (EN)"
            required
            value={owner.nameEn}
            onChange={(e) => setOwner((p) => ({ ...p, nameEn: e.target.value }))}
          />
          <FormInput
            label="Owner Name (BN)"
            required
            value={owner.nameBn}
            onChange={(e) => setOwner((p) => ({ ...p, nameBn: e.target.value }))}
          />
          <FormInput
            label="Role (EN)"
            required
            value={owner.roleEn}
            onChange={(e) => setOwner((p) => ({ ...p, roleEn: e.target.value }))}
          />
          <FormInput
            label="Role (BN)"
            required
            value={owner.roleBn}
            onChange={(e) => setOwner((p) => ({ ...p, roleBn: e.target.value }))}
          />
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Quote (EN) <span className="text-[#C81E2B]">*</span>
            </label>
            <textarea
              rows={2}
              value={owner.quoteEn}
              onChange={(e) =>
                setOwner((p) => ({ ...p, quoteEn: e.target.value }))
              }
              className={textareaCls}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Quote (BN) <span className="text-[#C81E2B]">*</span>
            </label>
            <textarea
              rows={2}
              value={owner.quoteBn}
              onChange={(e) =>
                setOwner((p) => ({ ...p, quoteBn: e.target.value }))
              }
              className={textareaCls}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Bio (EN) <span className="text-[#C81E2B]">*</span>
            </label>
            <textarea
              rows={3}
              value={owner.bioEn}
              onChange={(e) => setOwner((p) => ({ ...p, bioEn: e.target.value }))}
              className={textareaCls}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Bio (BN) <span className="text-[#C81E2B]">*</span>
            </label>
            <textarea
              rows={3}
              value={owner.bioBn}
              onChange={(e) => setOwner((p) => ({ ...p, bioBn: e.target.value }))}
              className={textareaCls}
            />
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {(
          [
            { label: "Mission", state: mission, setter: setMission },
            { label: "Vision", state: vision, setter: setVision },
          ] as const
        ).map((block) => (
          <div
            key={block.label}
            className="space-y-4 rounded-xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-base font-bold text-[#0B1648]">
              {block.label} Statement
            </h3>
            <FormInput
              label="Title (EN)"
              required
              value={block.state.titleEn}
              onChange={(e) =>
                block.setter((p) => ({ ...p, titleEn: e.target.value }))
              }
            />
            <FormInput
              label="Title (BN)"
              required
              value={block.state.titleBn}
              onChange={(e) =>
                block.setter((p) => ({ ...p, titleBn: e.target.value }))
              }
            />
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Text (EN) <span className="text-[#C81E2B]">*</span>
              </label>
              <textarea
                rows={3}
                value={block.state.textEn}
                onChange={(e) =>
                  block.setter((p) => ({ ...p, textEn: e.target.value }))
                }
                className={textareaCls}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Text (BN) <span className="text-[#C81E2B]">*</span>
              </label>
              <textarea
                rows={3}
                value={block.state.textBn}
                onChange={(e) =>
                  block.setter((p) => ({ ...p, textBn: e.target.value }))
                }
                className={textareaCls}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Company Stats */}
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0B1648]">
            Company Stats ({stats.length})
          </h3>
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

        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:grid-cols-5"
          >
            <FormInput
              label="Value (EN)"
              value={stat.valueEn}
              onChange={(e) => {
                const next = [...stats];
                next[idx] = { ...next[idx], valueEn: e.target.value };
                setStats(next);
              }}
            />
            <FormInput
              label="Value (BN)"
              value={stat.valueBn}
              onChange={(e) => {
                const next = [...stats];
                next[idx] = { ...next[idx], valueBn: e.target.value };
                setStats(next);
              }}
            />
            <FormInput
              label="Label (EN)"
              value={stat.labelEn}
              onChange={(e) => {
                const next = [...stats];
                next[idx] = { ...next[idx], labelEn: e.target.value };
                setStats(next);
              }}
            />
            <FormInput
              label="Label (BN)"
              value={stat.labelBn}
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

      {/* Core Values & Quality Standards */}
      {(
        [
          {
            heading: "Core Values",
            items: coreValues,
            setter: setCoreValues,
          },
          {
            heading: "Quality Standards",
            items: qualityStandards,
            setter: setQualityStandards,
          },
        ] as const
      ).map((group) => (
        <div
          key={group.heading}
          className="space-y-4 rounded-xl border border-slate-200 bg-white p-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#0B1648]">
              {group.heading} ({group.items.length})
            </h3>
            <button
              type="button"
              onClick={() =>
                group.setter((prev) => [
                  ...prev,
                  { titleEn: "", titleBn: "", descEn: "", descBn: "" },
                ])
              }
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1648] hover:bg-slate-50"
            >
              <Plus className="h-3.5 w-3.5" /> Add Item
            </button>
          </div>

          {group.items.map((item, idx) => (
            <div
              key={idx}
              className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    group.setter(group.items.filter((_, i) => i !== idx))
                  }
                  className="rounded p-1 text-[#C81E2B] hover:bg-red-50"
                  aria-label="Remove item"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FormInput
                  label="Title (EN)"
                  value={item.titleEn}
                  onChange={(e) => {
                    const next = [...group.items];
                    next[idx] = { ...next[idx], titleEn: e.target.value };
                    group.setter(next);
                  }}
                />
                <FormInput
                  label="Title (BN)"
                  value={item.titleBn}
                  onChange={(e) => {
                    const next = [...group.items];
                    next[idx] = { ...next[idx], titleBn: e.target.value };
                    group.setter(next);
                  }}
                />
                <FormInput
                  label="Description (EN)"
                  value={item.descEn}
                  onChange={(e) => {
                    const next = [...group.items];
                    next[idx] = { ...next[idx], descEn: e.target.value };
                    group.setter(next);
                  }}
                />
                <FormInput
                  label="Description (BN)"
                  value={item.descBn}
                  onChange={(e) => {
                    const next = [...group.items];
                    next[idx] = { ...next[idx], descBn: e.target.value };
                    group.setter(next);
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      ))}

      <div className="flex justify-end">
        <SubmitButton
          isLoading={isSaving}
          loadingText="Saving Corporate Profile..."
          className="bg-[#0B1648] px-6 text-white hover:bg-[#0B1648]/90"
        >
          Save Corporate Profile
        </SubmitButton>
      </div>
    </form>
  );
}
