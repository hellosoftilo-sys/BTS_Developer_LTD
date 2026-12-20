"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  createInspirationAction,
  updateInspirationAction,
} from "../../../../services/custom/content.service";
import type {
  IGlobalInspiration,
  IUpsertInspirationPayload,
} from "../../../../types/content.types";
import { FormInput } from "../../../common/form/FormInput";
import { SubmitButton } from "../../../common/form/SubmitButton";
import { ImageUploadField } from "../properties/ImageUploadField";

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

export interface InspirationFormModalProps {
  inspiration: IGlobalInspiration | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

export function InspirationFormModal({
  inspiration,
  onClose,
  onSaved,
}: InspirationFormModalProps) {
  const isEdit = Boolean(inspiration?.id);
  const [slug, setSlug] = useState(inspiration?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [nameEn, setNameEn] = useState(inspiration?.nameEn ?? "");
  const [nameBn, setNameBn] = useState(inspiration?.nameBn ?? "");
  const [cityEn, setCityEn] = useState(inspiration?.cityEn ?? "");
  const [cityBn, setCityBn] = useState(inspiration?.cityBn ?? "");
  const [heightOrTagEn, setHeightOrTagEn] = useState(
    inspiration?.heightOrTagEn ?? ""
  );
  const [heightOrTagBn, setHeightOrTagBn] = useState(
    inspiration?.heightOrTagBn ?? ""
  );
  const [image, setImage] = useState(inspiration?.image ?? "");
  const [inspirationEn, setInspirationEn] = useState(
    inspiration?.inspirationEn ?? ""
  );
  const [inspirationBn, setInspirationBn] = useState(
    inspiration?.inspirationBn ?? ""
  );
  const [takeawayTitleEn, setTakeawayTitleEn] = useState(
    inspiration?.takeawayTitleEn ?? ""
  );
  const [takeawayTitleBn, setTakeawayTitleBn] = useState(
    inspiration?.takeawayTitleBn ?? ""
  );
  const [takeawayDescEn, setTakeawayDescEn] = useState(
    inspiration?.takeawayDescEn ?? ""
  );
  const [takeawayDescBn, setTakeawayDescBn] = useState(
    inspiration?.takeawayDescBn ?? ""
  );
  const [engineeringTagEn, setEngineeringTagEn] = useState(
    inspiration?.engineeringTagEn ?? ""
  );
  const [engineeringTagBn, setEngineeringTagBn] = useState(
    inspiration?.engineeringTagBn ?? ""
  );
  const [sortOrder, setSortOrder] = useState(
    String(inspiration?.sortOrder ?? 0)
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSubmitting, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const required: Array<[string, string]> = [
      [nameEn, "Name (EN)"],
      [nameBn, "Name (BN)"],
      [slug, "Slug"],
      [cityEn, "City (EN)"],
      [cityBn, "City (BN)"],
      [heightOrTagEn, "Height / Tag (EN)"],
      [heightOrTagBn, "Height / Tag (BN)"],
      [image, "Image URL"],
      [inspirationEn, "Inspiration (EN)"],
      [inspirationBn, "Inspiration (BN)"],
      [takeawayTitleEn, "Takeaway Title (EN)"],
      [takeawayTitleBn, "Takeaway Title (BN)"],
      [takeawayDescEn, "Takeaway Description (EN)"],
      [takeawayDescBn, "Takeaway Description (BN)"],
      [engineeringTagEn, "Engineering Tag (EN)"],
      [engineeringTagBn, "Engineering Tag (BN)"],
    ];

    for (const [val, label] of required) {
      if (!val.trim()) {
        setErrorMessage(`${label} is required.`);
        return;
      }
    }

    if (!/^[a-z0-9-]+$/.test(slug.trim())) {
      setErrorMessage("Slug must be lowercase kebab-case (a-z, 0-9, hyphens).");
      return;
    }

    const payload: IUpsertInspirationPayload = {
      slug: slug.trim(),
      nameEn: nameEn.trim(),
      nameBn: nameBn.trim(),
      cityEn: cityEn.trim(),
      cityBn: cityBn.trim(),
      heightOrTagEn: heightOrTagEn.trim(),
      heightOrTagBn: heightOrTagBn.trim(),
      image: image.trim(),
      inspirationEn: inspirationEn.trim(),
      inspirationBn: inspirationBn.trim(),
      takeawayTitleEn: takeawayTitleEn.trim(),
      takeawayTitleBn: takeawayTitleBn.trim(),
      takeawayDescEn: takeawayDescEn.trim(),
      takeawayDescBn: takeawayDescBn.trim(),
      engineeringTagEn: engineeringTagEn.trim(),
      engineeringTagBn: engineeringTagBn.trim(),
      sortOrder: Number.isFinite(Number(sortOrder)) ? Number(sortOrder) : 0,
    };

    setIsSubmitting(true);
    try {
      const res =
        isEdit && inspiration
          ? await updateInspirationAction(inspiration.id, payload)
          : await createInspirationAction(payload);

      if (!res.success) {
        setErrorMessage(res.message || "Failed to save inspiration.");
        return;
      }

      onSaved(
        isEdit
          ? `Inspiration "${payload.nameEn}" updated.`
          : `Inspiration "${payload.nameEn}" created.`
      );
      onClose();
    } catch {
      setErrorMessage("Unexpected error while saving inspiration.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const textareaCls =
    "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1648] focus:outline-none focus:ring-2 focus:ring-[#0B1648]/20";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspiration-modal-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h3 id="inspiration-modal-title" className="text-base font-bold text-[#0B1648]">
            {isEdit
              ? `Edit Inspiration: ${inspiration?.nameEn}`
              : "Add Global Architectural Inspiration"}
          </h3>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            {errorMessage && (
              <div
                role="alert"
                className="rounded-lg border border-[#C81E2B]/30 bg-red-50 px-4 py-2.5 text-sm font-medium text-[#C81E2B]"
              >
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormInput
                label="Landmark Name (EN)"
                required
                value={nameEn}
                onChange={(e) => {
                  const val = e.target.value;
                  setNameEn(val);
                  if (!slugTouched) setSlug(slugify(val));
                }}
                placeholder="e.g. Burj Khalifa"
              />
              <FormInput
                label="Landmark Name (BN)"
                required
                value={nameBn}
                onChange={(e) => setNameBn(e.target.value)}
                placeholder="e.g. বুর্জ খলিফা"
              />
              <FormInput
                label="Slug"
                required
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(e.target.value.toLowerCase());
                }}
                placeholder="burj-khalifa"
              />
              <FormInput
                label="Sort Order"
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              />
            </div>

            <ImageUploadField
              label="Landmark Image"
              variant="cover"
              required
              value={image}
              onChange={setImage}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormInput label="City (EN)" required value={cityEn} onChange={(e) => setCityEn(e.target.value)} />
              <FormInput label="City (BN)" required value={cityBn} onChange={(e) => setCityBn(e.target.value)} />
              <FormInput label="Height / Tag (EN)" required value={heightOrTagEn} onChange={(e) => setHeightOrTagEn(e.target.value)} />
              <FormInput label="Height / Tag (BN)" required value={heightOrTagBn} onChange={(e) => setHeightOrTagBn(e.target.value)} />
              <FormInput label="Takeaway Title (EN)" required value={takeawayTitleEn} onChange={(e) => setTakeawayTitleEn(e.target.value)} />
              <FormInput label="Takeaway Title (BN)" required value={takeawayTitleBn} onChange={(e) => setTakeawayTitleBn(e.target.value)} />
              <FormInput label="Engineering Tag (EN)" required value={engineeringTagEn} onChange={(e) => setEngineeringTagEn(e.target.value)} />
              <FormInput label="Engineering Tag (BN)" required value={engineeringTagBn} onChange={(e) => setEngineeringTagBn(e.target.value)} />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Inspiration Story (EN) <span className="text-[#C81E2B]">*</span>
                </label>
                <textarea rows={3} value={inspirationEn} onChange={(e) => setInspirationEn(e.target.value)} className={textareaCls} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Inspiration Story (BN) <span className="text-[#C81E2B]">*</span>
                </label>
                <textarea rows={3} value={inspirationBn} onChange={(e) => setInspirationBn(e.target.value)} className={textareaCls} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Takeaway Description (EN) <span className="text-[#C81E2B]">*</span>
                </label>
                <textarea rows={3} value={takeawayDescEn} onChange={(e) => setTakeawayDescEn(e.target.value)} className={textareaCls} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Takeaway Description (BN) <span className="text-[#C81E2B]">*</span>
                </label>
                <textarea rows={3} value={takeawayDescBn} onChange={(e) => setTakeawayDescBn(e.target.value)} className={textareaCls} />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
            >
              Cancel
            </button>
            <SubmitButton
              isLoading={isSubmitting}
              loadingText="Saving..."
              className="bg-[#0B1648] text-white hover:bg-[#0B1648]/90"
            >
              {isEdit ? "Save Changes" : "Create Inspiration"}
            </SubmitButton>
          </div>
        </form>
      </div>
    </div>
  );
}
