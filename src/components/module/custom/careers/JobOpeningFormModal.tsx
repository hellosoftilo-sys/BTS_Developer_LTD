"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  createJobOpeningAction,
  updateJobOpeningAction,
} from "../../../../services/custom/careers.service";
import type {
  IJobOpening,
  IUpsertJobOpeningPayload,
  JobDepartment,
} from "../../../../types/careers.types";
import { FormInput } from "../../../common/form/FormInput";
import { FormSelect, type ISelectOption } from "../../../common/form/FormSelect";
import { SubmitButton } from "../../../common/form/SubmitButton";

const DEPARTMENT_LABELS: Record<
  JobDepartment,
  { labelEn: string; labelBn: string }
> = {
  engineering: { labelEn: "Engineering", labelBn: "ইঞ্জিনিয়ারিং" },
  architecture: { labelEn: "Architecture", labelBn: "আর্কিটেকচার" },
  "sales-marketing": {
    labelEn: "Sales & Marketing",
    labelBn: "সেলস ও মার্কেটিং",
  },
  operations: { labelEn: "Operations", labelBn: "অপারেশনস" },
};

const DEPARTMENT_OPTIONS: ISelectOption[] = (
  Object.keys(DEPARTMENT_LABELS) as JobDepartment[]
).map((dept) => ({
  value: dept,
  label: DEPARTMENT_LABELS[dept].labelEn,
}));

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const splitLines = (text: string): string[] =>
  text
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

const joinLines = (items?: string[]): string =>
  Array.isArray(items) ? items.join("\n") : "";

interface JobFormState {
  slug: string;
  department: JobDepartment;
  departmentLabelEn: string;
  departmentLabelBn: string;
  titleEn: string;
  titleBn: string;
  employmentTypeEn: string;
  employmentTypeBn: string;
  locationEn: string;
  locationBn: string;
  experienceEn: string;
  experienceBn: string;
  summaryEn: string;
  summaryBn: string;
  responsibilitiesEnText: string;
  responsibilitiesBnText: string;
  requirementsEnText: string;
  requirementsBnText: string;
  isActive: boolean;
}

const buildInitialState = (job?: IJobOpening | null): JobFormState => ({
  slug: job?.slug ?? "",
  department: job?.department ?? "engineering",
  departmentLabelEn:
    job?.departmentLabelEn ?? DEPARTMENT_LABELS.engineering.labelEn,
  departmentLabelBn:
    job?.departmentLabelBn ?? DEPARTMENT_LABELS.engineering.labelBn,
  titleEn: job?.titleEn ?? "",
  titleBn: job?.titleBn ?? "",
  employmentTypeEn: job?.employmentTypeEn ?? "Full-time",
  employmentTypeBn: job?.employmentTypeBn ?? "ফুল-টাইম",
  locationEn: job?.locationEn ?? "Feni, Bangladesh",
  locationBn: job?.locationBn ?? "ফেনী, বাংলাদেশ",
  experienceEn: job?.experienceEn ?? "",
  experienceBn: job?.experienceBn ?? "",
  summaryEn: job?.summaryEn ?? "",
  summaryBn: job?.summaryBn ?? "",
  responsibilitiesEnText: joinLines(job?.responsibilitiesEn),
  responsibilitiesBnText: joinLines(job?.responsibilitiesBn),
  requirementsEnText: joinLines(job?.requirementsEn),
  requirementsBnText: joinLines(job?.requirementsBn),
  isActive: job?.isActive ?? true,
});

export interface JobOpeningFormModalProps {
  job: IJobOpening | null;
  onClose: () => void;
  onSaved: (message: string, savedJob?: IJobOpening) => void;
}

export function JobOpeningFormModal({
  job,
  onClose,
  onSaved,
}: JobOpeningFormModalProps) {
  const isEdit = Boolean(job?.id);
  const [form, setForm] = useState<JobFormState>(() => buildInitialState(job));
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSubmitting, onClose]);

  const setField = <K extends keyof JobFormState>(
    key: K,
    value: JobFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const requiredFields: Array<[string, string]> = [
      [form.titleEn, "Job Title (EN)"],
      [form.titleBn, "Job Title (BN)"],
      [form.slug, "Slug"],
      [form.departmentLabelEn, "Department Label (EN)"],
      [form.departmentLabelBn, "Department Label (BN)"],
      [form.employmentTypeEn, "Employment Type (EN)"],
      [form.employmentTypeBn, "Employment Type (BN)"],
      [form.locationEn, "Location (EN)"],
      [form.locationBn, "Location (BN)"],
      [form.experienceEn, "Experience (EN)"],
      [form.experienceBn, "Experience (BN)"],
      [form.summaryEn, "Summary (EN)"],
      [form.summaryBn, "Summary (BN)"],
    ];

    for (const [val, label] of requiredFields) {
      if (!val.trim()) {
        setErrorMessage(`${label} is required.`);
        return;
      }
    }

    if (!/^[a-z0-9-]+$/.test(form.slug.trim())) {
      setErrorMessage("Slug must be lowercase kebab-case (a-z, 0-9, hyphens).");
      return;
    }

    const responsibilitiesEn = splitLines(form.responsibilitiesEnText);
    const responsibilitiesBn = splitLines(form.responsibilitiesBnText);
    const requirementsEn = splitLines(form.requirementsEnText);
    const requirementsBn = splitLines(form.requirementsBnText);

    if (
      responsibilitiesEn.length === 0 ||
      responsibilitiesBn.length === 0 ||
      requirementsEn.length === 0 ||
      requirementsBn.length === 0
    ) {
      setErrorMessage(
        "Responsibilities and Requirements (both EN and BN) each require at least 1 item (one per line)."
      );
      return;
    }

    const payload: IUpsertJobOpeningPayload = {
      slug: form.slug.trim(),
      department: form.department,
      departmentLabelEn: form.departmentLabelEn.trim(),
      departmentLabelBn: form.departmentLabelBn.trim(),
      titleEn: form.titleEn.trim(),
      titleBn: form.titleBn.trim(),
      employmentTypeEn: form.employmentTypeEn.trim(),
      employmentTypeBn: form.employmentTypeBn.trim(),
      locationEn: form.locationEn.trim(),
      locationBn: form.locationBn.trim(),
      experienceEn: form.experienceEn.trim(),
      experienceBn: form.experienceBn.trim(),
      summaryEn: form.summaryEn.trim(),
      summaryBn: form.summaryBn.trim(),
      responsibilitiesEn,
      responsibilitiesBn,
      requirementsEn,
      requirementsBn,
      isActive: form.isActive,
    };

    setIsSubmitting(true);
    try {
      const res =
        isEdit && job
          ? await updateJobOpeningAction(job.id, payload)
          : await createJobOpeningAction(payload);

      if (!res.success) {
        setErrorMessage(res.message || "Failed to save job opening.");
        return;
      }

      onSaved(
        isEdit
          ? `Job opening "${payload.titleEn}" updated.`
          : `Job opening "${payload.titleEn}" created.`,
        res.data
      );
      onClose();
    } catch {
      setErrorMessage("Unexpected error while saving job opening.");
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
      aria-labelledby="job-modal-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h3 id="job-modal-title" className="text-lg font-bold text-[#0B1648]">
              {isEdit ? `Edit Job: ${job?.titleEn}` : "Add New Job Opening"}
            </h3>
            <p className="text-xs text-slate-500">
              Bilingual (EN / BN) job posting details, responsibilities, and requirements.
            </p>
          </div>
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
                className="rounded-lg border border-[#C81E2B]/30 bg-red-50 px-4 py-3 text-sm font-medium text-[#C81E2B]"
              >
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormInput
                label="Job Title (English)"
                required
                value={form.titleEn}
                onChange={(e) => {
                  const val = e.target.value;
                  setField("titleEn", val);
                  if (!slugTouched) setField("slug", slugify(val));
                }}
                placeholder="e.g. Site Civil Engineer"
              />
              <FormInput
                label="Job Title (Bangla)"
                required
                value={form.titleBn}
                onChange={(e) => setField("titleBn", e.target.value)}
                placeholder="e.g. সাইট সিভিল ইঞ্জিনিয়ার"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormInput
                label="Slug"
                required
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setField("slug", e.target.value.toLowerCase());
                }}
                placeholder="site-civil-engineer"
              />
              <FormSelect
                label="Department"
                required
                value={form.department}
                onChange={(e) => {
                  const dept = e.target.value as JobDepartment;
                  setForm((prev) => ({
                    ...prev,
                    department: dept,
                    departmentLabelEn: DEPARTMENT_LABELS[dept].labelEn,
                    departmentLabelBn: DEPARTMENT_LABELS[dept].labelBn,
                  }));
                }}
                options={DEPARTMENT_OPTIONS}
              />
              <FormInput
                label="Department Label (EN)"
                required
                value={form.departmentLabelEn}
                onChange={(e) => setField("departmentLabelEn", e.target.value)}
              />
              <FormInput
                label="Department Label (BN)"
                required
                value={form.departmentLabelBn}
                onChange={(e) => setField("departmentLabelBn", e.target.value)}
              />
              <FormInput
                label="Employment Type (EN)"
                required
                value={form.employmentTypeEn}
                onChange={(e) => setField("employmentTypeEn", e.target.value)}
              />
              <FormInput
                label="Employment Type (BN)"
                required
                value={form.employmentTypeBn}
                onChange={(e) => setField("employmentTypeBn", e.target.value)}
              />
              <FormInput
                label="Location (EN)"
                required
                value={form.locationEn}
                onChange={(e) => setField("locationEn", e.target.value)}
              />
              <FormInput
                label="Location (BN)"
                required
                value={form.locationBn}
                onChange={(e) => setField("locationBn", e.target.value)}
              />
              <FormInput
                label="Experience (EN)"
                required
                value={form.experienceEn}
                onChange={(e) => setField("experienceEn", e.target.value)}
                placeholder="e.g. 2–4 Years Exp"
              />
              <FormInput
                label="Experience (BN)"
                required
                value={form.experienceBn}
                onChange={(e) => setField("experienceBn", e.target.value)}
                placeholder="e.g. ২–৪ বছরের অভিজ্ঞতা"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Summary (EN) <span className="text-[#C81E2B]">*</span>
                </label>
                <textarea
                  rows={3}
                  value={form.summaryEn}
                  onChange={(e) => setField("summaryEn", e.target.value)}
                  className={textareaCls}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Summary (BN) <span className="text-[#C81E2B]">*</span>
                </label>
                <textarea
                  rows={3}
                  value={form.summaryBn}
                  onChange={(e) => setField("summaryBn", e.target.value)}
                  className={textareaCls}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Responsibilities (EN, one per line){" "}
                  <span className="text-[#C81E2B]">*</span>
                </label>
                <textarea
                  rows={4}
                  value={form.responsibilitiesEnText}
                  onChange={(e) =>
                    setField("responsibilitiesEnText", e.target.value)
                  }
                  className={textareaCls}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Responsibilities (BN, one per line){" "}
                  <span className="text-[#C81E2B]">*</span>
                </label>
                <textarea
                  rows={4}
                  value={form.responsibilitiesBnText}
                  onChange={(e) =>
                    setField("responsibilitiesBnText", e.target.value)
                  }
                  className={textareaCls}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Requirements (EN, one per line){" "}
                  <span className="text-[#C81E2B]">*</span>
                </label>
                <textarea
                  rows={4}
                  value={form.requirementsEnText}
                  onChange={(e) => setField("requirementsEnText", e.target.value)}
                  className={textareaCls}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Requirements (BN, one per line){" "}
                  <span className="text-[#C81E2B]">*</span>
                </label>
                <textarea
                  rows={4}
                  value={form.requirementsBnText}
                  onChange={(e) => setField("requirementsBnText", e.target.value)}
                  className={textareaCls}
                />
              </div>
            </div>

            <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setField("isActive", e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-[#0B1648] focus:ring-[#0B1648]"
              />
              Active (visible on public Careers page)
            </label>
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
              loadingText={isEdit ? "Updating..." : "Creating..."}
              className="bg-[#0B1648] text-white hover:bg-[#0B1648]/90"
            >
              {isEdit ? "Save Changes" : "Create Job Opening"}
            </SubmitButton>
          </div>
        </form>
      </div>
    </div>
  );
}
