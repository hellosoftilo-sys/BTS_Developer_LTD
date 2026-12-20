"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  createEngineerAction,
  updateEngineerAction,
} from "../../../../services/custom/content.service";
import type {
  ITeamEngineer,
  IUpsertEngineerPayload,
} from "../../../../types/content.types";
import { FormInput } from "../../../common/form/FormInput";
import { SubmitButton } from "../../../common/form/SubmitButton";
import { ImageUploadField } from "../properties/ImageUploadField";

export interface EngineerFormModalProps {
  engineer: ITeamEngineer | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

export function EngineerFormModal({
  engineer,
  onClose,
  onSaved,
}: EngineerFormModalProps) {
  const isEdit = Boolean(engineer?.id);
  const [nameEn, setNameEn] = useState(engineer?.nameEn ?? "");
  const [nameBn, setNameBn] = useState(engineer?.nameBn ?? "");
  const [roleEn, setRoleEn] = useState(engineer?.roleEn ?? "");
  const [roleBn, setRoleBn] = useState(engineer?.roleBn ?? "");
  const [qualificationEn, setQualificationEn] = useState(
    engineer?.qualificationEn ?? ""
  );
  const [qualificationBn, setQualificationBn] = useState(
    engineer?.qualificationBn ?? ""
  );
  const [image, setImage] = useState(engineer?.image ?? "");
  const [sortOrder, setSortOrder] = useState(String(engineer?.sortOrder ?? 0));
  const [isActive, setIsActive] = useState(engineer?.isActive ?? true);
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
      [roleEn, "Role (EN)"],
      [roleBn, "Role (BN)"],
      [qualificationEn, "Qualification (EN)"],
      [qualificationBn, "Qualification (BN)"],
      [image, "Photo URL"],
    ];

    for (const [val, label] of required) {
      if (!val.trim()) {
        setErrorMessage(`${label} is required.`);
        return;
      }
    }

    const payload: IUpsertEngineerPayload = {
      nameEn: nameEn.trim(),
      nameBn: nameBn.trim(),
      roleEn: roleEn.trim(),
      roleBn: roleBn.trim(),
      qualificationEn: qualificationEn.trim(),
      qualificationBn: qualificationBn.trim(),
      image: image.trim(),
      sortOrder: Number.isFinite(Number(sortOrder)) ? Number(sortOrder) : 0,
      isActive,
    };

    setIsSubmitting(true);
    try {
      const res =
        isEdit && engineer
          ? await updateEngineerAction(engineer.id, payload)
          : await createEngineerAction(payload);

      if (!res.success) {
        setErrorMessage(res.message || "Failed to save team engineer.");
        return;
      }

      onSaved(
        isEdit
          ? `Team member "${payload.nameEn}" updated.`
          : `Team member "${payload.nameEn}" added.`
      );
      onClose();
    } catch {
      setErrorMessage("Unexpected error while saving team engineer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="engineer-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h3 id="engineer-modal-title" className="text-base font-bold text-[#0B1648]">
            {isEdit ? `Edit Engineer: ${engineer?.nameEn}` : "Add Engineering Team Member"}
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

            <ImageUploadField
              label="Engineer Photo"
              variant="square"
              required
              value={image}
              onChange={setImage}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormInput label="Name (EN)" required value={nameEn} onChange={(e) => setNameEn(e.target.value)} />
              <FormInput label="Name (BN)" required value={nameBn} onChange={(e) => setNameBn(e.target.value)} />
              <FormInput label="Role (EN)" required value={roleEn} onChange={(e) => setRoleEn(e.target.value)} />
              <FormInput label="Role (BN)" required value={roleBn} onChange={(e) => setRoleBn(e.target.value)} />
              <FormInput label="Qualification (EN)" required value={qualificationEn} onChange={(e) => setQualificationEn(e.target.value)} />
              <FormInput label="Qualification (BN)" required value={qualificationBn} onChange={(e) => setQualificationBn(e.target.value)} />
            </div>

            <div className="flex flex-wrap items-center gap-6 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#0B1648] focus:ring-[#0B1648]"
                />
                Active on About Page
              </label>
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-slate-700">Sort Order</label>
                <input
                  type="number"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="w-24 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                />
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
              {isEdit ? "Save Changes" : "Add Engineer"}
            </SubmitButton>
          </div>
        </form>
      </div>
    </div>
  );
}
