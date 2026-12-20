"use client";

import React, { useEffect, useState } from "react";
import { Calendar, Mail, Phone, Building2, X } from "lucide-react";
import { formatDateTime } from "../../../../lib/formatters";
import {
  updateInquiryAction,
  updateSiteVisitAction,
} from "../../../../services/custom/leads.service";
import type {
  IInquiry,
  ISiteVisit,
  InquiryStatus,
  SiteVisitStatus,
} from "../../../../types/leads.types";
import { FormSelect, type ISelectOption } from "../../../common/form/FormSelect";
import { SubmitButton } from "../../../common/form/SubmitButton";

const INQUIRY_STATUS_OPTIONS: ISelectOption[] = [
  { label: "New", value: "new" },
  { label: "Contacted", value: "contacted" },
  { label: "Qualified", value: "qualified" },
  { label: "Closed", value: "closed" },
];

const SITE_VISIT_STATUS_OPTIONS: ISelectOption[] = [
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

export type LeadFollowUpTarget =
  | { kind: "inquiry"; item: IInquiry }
  | { kind: "siteVisit"; item: ISiteVisit };

export interface LeadFollowUpModalProps {
  target: LeadFollowUpTarget;
  onClose: () => void;
  onSaved: (message: string) => void;
}

export function LeadFollowUpModal({
  target,
  onClose,
  onSaved,
}: LeadFollowUpModalProps) {
  const [status, setStatus] = useState<string>(target.item.status);
  const [adminNotes, setAdminNotes] = useState<string>(
    target.item.adminNotes ?? ""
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

    if (adminNotes.length > 2000) {
      setErrorMessage("Admin notes cannot exceed 2000 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      const trimmedNotes = adminNotes.trim();
      const res =
        target.kind === "inquiry"
          ? await updateInquiryAction(target.item.id, {
              status: status as InquiryStatus,
              adminNotes: trimmedNotes,
            })
          : await updateSiteVisitAction(target.item.id, {
              status: status as SiteVisitStatus,
              adminNotes: trimmedNotes,
            });

      if (!res.success) {
        setErrorMessage(res.message || "Failed to update record.");
        return;
      }

      onSaved(
        target.kind === "inquiry"
          ? `Inquiry from "${target.item.name}" updated.`
          : `Site visit for "${target.item.name}" updated.`
      );
      onClose();
    } catch {
      setErrorMessage("Unexpected error while updating record.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-followup-title"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h3
              id="lead-followup-title"
              className="text-base font-bold text-[#0B1648]"
            >
              {target.kind === "inquiry"
                ? "Inquiry Follow-Up"
                : "Site Visit Follow-Up"}
            </h3>
            <p className="text-xs text-slate-500">
              Received {formatDateTime(target.item.createdAt)}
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

            {/* Lead Summary Card */}
            <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#0B1648]">
                  {target.item.name}
                </span>
                {target.kind === "inquiry" && (
                  <span className="rounded bg-white px-2 py-0.5 text-xs font-semibold uppercase text-[#C81E2B] ring-1 ring-slate-200">
                    {target.item.inquiryType}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  {target.item.phone}
                </span>

                {target.kind === "inquiry" && target.item.email && (
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5 text-slate-400" />
                    {target.item.email}
                  </span>
                )}

                {target.kind === "siteVisit" && (
                  <>
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="h-3.5 w-3.5 text-slate-400" />
                      {target.item.propertyTitle}
                    </span>
                    {target.item.visitDate && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#C81E2B]" />
                        {target.item.visitDate}
                      </span>
                    )}
                  </>
                )}
              </div>

              {target.item.message && (
                <p className="mt-2 border-t border-slate-200 pt-2 text-xs leading-relaxed text-slate-700">
                  {target.item.message}
                </p>
              )}
            </div>

            <FormSelect
              label="CRM Status"
              required
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              options={
                target.kind === "inquiry"
                  ? INQUIRY_STATUS_OPTIONS
                  : SITE_VISIT_STATUS_OPTIONS
              }
            />

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="lead-admin-notes"
                  className="text-sm font-medium text-slate-700"
                >
                  Admin Notes
                </label>
                <span className="text-xs text-slate-400">
                  {adminNotes.length}/2000
                </span>
              </div>
              <textarea
                id="lead-admin-notes"
                rows={4}
                maxLength={2000}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Log call outcome, follow-up date, or client preferences..."
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1648] focus:outline-none focus:ring-2 focus:ring-[#0B1648]/20"
              />
            </div>
          </div>

          {/* Footer */}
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
              Save Follow-Up
            </SubmitButton>
          </div>
        </form>
      </div>
    </div>
  );
}
