"use client";

import React, { useEffect, useState } from "react";
import { ExternalLink, FileText, Mail, Phone, X } from "lucide-react";
import { formatDateTime } from "../../../../lib/formatters";
import { updateApplicationStatusAction } from "../../../../services/custom/careers.service";
import type {
  ApplicationStatus,
  IJobApplication,
} from "../../../../types/careers.types";
import { FormSelect, type ISelectOption } from "../../../common/form/FormSelect";
import { SubmitButton } from "../../../common/form/SubmitButton";

const APPLICATION_STATUS_OPTIONS: ISelectOption[] = [
  { label: "Submitted", value: "submitted" },
  { label: "Shortlisted", value: "shortlisted" },
  { label: "Interviewed", value: "interviewed" },
  { label: "Rejected", value: "rejected" },
  { label: "Hired", value: "hired" },
];

export interface ApplicationReviewModalProps {
  application: IJobApplication;
  onClose: () => void;
  onSaved: (message: string, updatedApp?: IJobApplication) => void;
}

export function ApplicationReviewModal({
  application,
  onClose,
  onSaved,
}: ApplicationReviewModalProps) {
  const [status, setStatus] = useState<ApplicationStatus>(application.status);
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
    setIsSubmitting(true);
    try {
      const res = await updateApplicationStatusAction(application.id, status);
      if (!res.success) {
        setErrorMessage(res.message || "Failed to update application status.");
        return;
      }
      onSaved(
        `Application from "${application.fullName}" marked as ${status}.`,
        res.data ?? { ...application, status }
      );
      onClose();
    } catch {
      setErrorMessage("Unexpected error while updating application.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-review-title"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h3
              id="application-review-title"
              className="text-base font-bold text-[#0B1648]"
            >
              Candidate Application
            </h3>
            <p className="text-xs text-slate-500">
              Submitted {formatDateTime(application.createdAt)}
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

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 p-6">
            {errorMessage && (
              <div
                role="alert"
                className="rounded-lg border border-[#C81E2B]/30 bg-red-50 px-4 py-2.5 text-sm font-medium text-[#C81E2B]"
              >
                {errorMessage}
              </div>
            )}

            <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#0B1648]">
                  {application.fullName}
                </span>
                <span className="rounded bg-white px-2 py-0.5 text-xs font-semibold text-[#0B1648] ring-1 ring-slate-200">
                  {application.experienceYears}
                </span>
              </div>
              <p className="text-xs font-medium text-[#C81E2B]">
                Position: {application.position}
              </p>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  {application.phone}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5 text-slate-400" />
                  {application.email}
                </span>
              </div>

              {application.portfolioUrl && (
                <a
                  href={application.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1648] hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Portfolio / LinkedIn
                </a>
              )}

              {application.coverNote && (
                <p className="mt-2 border-t border-slate-200 pt-2 text-xs leading-relaxed text-slate-700">
                  {application.coverNote}
                </p>
              )}

              <div className="border-t border-slate-200 pt-2">
                <a
                  href={application.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1648] hover:bg-slate-100"
                >
                  <FileText className="h-3.5 w-3.5 text-[#C81E2B]" />
                  {application.cvOriginalName || "Download CV / Resume"}
                </a>
              </div>
            </div>

            <FormSelect
              label="Application Status"
              required
              value={status}
              onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
              options={APPLICATION_STATUS_OPTIONS}
            />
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
              loadingText="Updating..."
              className="bg-[#0B1648] text-white hover:bg-[#0B1648]/90"
            >
              Update Status
            </SubmitButton>
          </div>
        </form>
      </div>
    </div>
  );
}
