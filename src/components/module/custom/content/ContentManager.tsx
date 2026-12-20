"use client";

import React, { useCallback, useState } from "react";
import {
  Building2,
  Edit3,
  Globe,
  HardHat,
  Plus,
  Trash2,
  UserCheck,
  X,
} from "lucide-react";
import {
  deleteEngineerAction,
  deleteInspirationAction,
  getAboutContent,
  getInspirationsList,
} from "../../../../services/custom/content.service";
import type {
  IAboutContent,
  IGlobalInspiration,
  ITeamEngineer,
} from "../../../../types/content.types";
import { ConfirmModal } from "../../../common/feedback/ConfirmModal";
import { DataTable, type IDataTableColumn } from "../../../common/table/DataTable";
import { AboutProfileForm } from "./AboutProfileForm";
import { EngineerFormModal } from "./EngineerFormModal";
import { InspirationFormModal } from "./InspirationFormModal";

export interface ContentManagerProps {
  initialAbout: IAboutContent | null;
  initialInspirations: IGlobalInspiration[];
  initialError?: string | null;
}

type ActiveTab = "about" | "engineers" | "inspirations";

type DeleteTarget =
  | { kind: "engineer"; id: string; label: string }
  | { kind: "inspiration"; id: string; label: string };

export function ContentManager({
  initialAbout,
  initialInspirations,
  initialError = null,
}: ContentManagerProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("about");
  const [about, setAbout] = useState<IAboutContent | null>(initialAbout);
  const [engineers, setEngineers] = useState<ITeamEngineer[]>(
    initialAbout?.engineers ?? []
  );
  const [inspirations, setInspirations] =
    useState<IGlobalInspiration[]>(initialInspirations);

  const [isLoadingAbout, setIsLoadingAbout] = useState(false);
  const [isLoadingInspirations, setIsLoadingInspirations] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(initialError ? { type: "error", text: initialError } : null);

  const [engineerModalOpen, setEngineerModalOpen] = useState(false);
  const [editingEngineer, setEditingEngineer] = useState<ITeamEngineer | null>(
    null
  );
  const [inspirationModalOpen, setInspirationModalOpen] = useState(false);
  const [editingInspiration, setEditingInspiration] =
    useState<IGlobalInspiration | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const refreshAbout = useCallback(async () => {
    setIsLoadingAbout(true);
    try {
      const res = await getAboutContent();
      if (res.success && res.data) {
        setAbout(res.data);
        setEngineers(res.data.engineers ?? []);
      } else {
        setFeedback({
          type: "error",
          text: res.message || "Failed to refresh About content.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Failed to refresh About content.",
      });
    } finally {
      setIsLoadingAbout(false);
    }
  }, []);

  const refreshInspirations = useCallback(async () => {
    setIsLoadingInspirations(true);
    try {
      const res = await getInspirationsList();
      if (res.success && Array.isArray(res.data)) {
        setInspirations(res.data);
      } else {
        setFeedback({
          type: "error",
          text: res.message || "Failed to refresh inspirations.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Failed to refresh inspirations.",
      });
    } finally {
      setIsLoadingInspirations(false);
    }
  }, []);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res =
        deleteTarget.kind === "engineer"
          ? await deleteEngineerAction(deleteTarget.id)
          : await deleteInspirationAction(deleteTarget.id);

      if (res.success) {
        setFeedback({
          type: "success",
          text: `${
            deleteTarget.kind === "engineer" ? "Team member" : "Inspiration"
          } "${deleteTarget.label}" deleted.`,
        });
        const kind = deleteTarget.kind;
        setDeleteTarget(null);
        if (kind === "engineer") {
          await refreshAbout();
        } else {
          await refreshInspirations();
        }
      } else {
        setFeedback({
          type: "error",
          text: res.message || "Failed to delete item.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Unexpected error while deleting item.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const engineerColumns: IDataTableColumn<ITeamEngineer>[] = [
    {
      header: "Engineer",
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
            {row.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={row.image}
                alt={row.nameEn}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <HardHat className="h-4 w-4 text-slate-400" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-[#0B1648]">{row.nameEn}</p>
            <p className="text-xs text-slate-500">{row.nameBn}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Role",
      cell: (row) => (
        <div className="text-xs">
          <p className="font-medium text-slate-800">{row.roleEn}</p>
          <p className="text-slate-500">{row.roleBn}</p>
        </div>
      ),
    },
    {
      header: "Qualification",
      cell: (row) => (
        <div className="text-xs">
          <p className="text-slate-800">{row.qualificationEn}</p>
          <p className="text-slate-500">{row.qualificationBn}</p>
        </div>
      ),
    },
    {
      header: "Actions",
      headerClassName: "text-right",
      className: "text-right",
      cell: (row) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => {
              setEditingEngineer(row);
              setEngineerModalOpen(true);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B1648] hover:bg-slate-50"
          >
            <Edit3 className="h-3.5 w-3.5" />
            Edit
          </button>
          <button
            type="button"
            onClick={() =>
              setDeleteTarget({
                kind: "engineer",
                id: row.id,
                label: row.nameEn,
              })
            }
            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#C81E2B] hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>
        </div>
      ),
    },
  ];

  const inspirationColumns: IDataTableColumn<IGlobalInspiration>[] = [
    {
      header: "Landmark",
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="h-11 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
            {row.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={row.image}
                alt={row.nameEn}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Globe className="h-4 w-4 text-slate-400" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-[#0B1648]">{row.nameEn}</p>
            <p className="text-xs text-slate-500">{row.nameBn}</p>
            <p className="font-mono text-[11px] text-slate-400">/{row.slug}</p>
          </div>
        </div>
      ),
    },
    {
      header: "City & Tag",
      cell: (row) => (
        <div className="text-xs">
          <p className="font-medium text-slate-800">{row.cityEn}</p>
          <p className="text-[#C81E2B]">{row.heightOrTagEn}</p>
        </div>
      ),
    },
    {
      header: "Engineering Takeaway",
      cell: (row) => (
        <div className="max-w-xs text-xs">
          <p className="font-semibold text-[#0B1648]">{row.takeawayTitleEn}</p>
          <p className="line-clamp-1 text-slate-500">{row.engineeringTagEn}</p>
        </div>
      ),
    },
    {
      header: "Actions",
      headerClassName: "text-right",
      className: "text-right",
      cell: (row) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => {
              setEditingInspiration(row);
              setInspirationModalOpen(true);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B1648] hover:bg-slate-50"
          >
            <Edit3 className="h-3.5 w-3.5" />
            Edit
          </button>
          <button
            type="button"
            onClick={() =>
              setDeleteTarget({
                kind: "inspiration",
                id: row.id,
                label: row.nameEn,
              })
            }
            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#C81E2B] hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            Corporate Content &amp; Team
          </h1>
          <p className="mt-1 text-[13.5px] leading-relaxed text-slate-500">
            Manage bilingual About profile, engineering team members, and global architectural inspirations.
          </p>
        </div>

        {activeTab === "engineers" && (
          <button
            type="button"
            onClick={() => {
              setEditingEngineer(null);
              setEngineerModalOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1648] px-4 py-2 text-[13.5px] font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-colors hover:bg-[#0B1648]/90"
          >
            <Plus className="h-4 w-4" />
            Add Engineer
          </button>
        )}

        {activeTab === "inspirations" && (
          <button
            type="button"
            onClick={() => {
              setEditingInspiration(null);
              setInspirationModalOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1648] px-4 py-2 text-[13.5px] font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-colors hover:bg-[#0B1648]/90"
          >
            <Plus className="h-4 w-4" />
            Add Inspiration
          </button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            Leadership Profile
          </p>
          <p className="mt-1.5 truncate text-base font-semibold tracking-tight text-slate-900">
            {about?.owner?.nameEn || "Not Configured"}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            Team Engineers
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-slate-900">
            {engineers.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            Global Inspirations
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-[#C81E2B]">
            {inspirations.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            Stats &amp; Values
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-slate-900">
            {(about?.stats?.length ?? 0) +
              (about?.coreValues?.length ?? 0) +
              (about?.qualityStandards?.length ?? 0)}
          </p>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role={feedback.type === "error" ? "alert" : "status"}
          className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium ${
            feedback.type === "error"
              ? "border-[#C81E2B]/30 bg-red-50 text-[#C81E2B]"
              : "border-emerald-200 bg-emerald-50 text-emerald-800"
          }`}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss message"
            className="rounded p-1 hover:bg-black/5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab("about")}
          className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === "about"
              ? "border-[#0B1648] text-[#0B1648]"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Building2 className="h-4 w-4" />
          Corporate Profile
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("engineers")}
          className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === "engineers"
              ? "border-[#0B1648] text-[#0B1648]"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <UserCheck className="h-4 w-4" />
          Engineering Team ({engineers.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("inspirations")}
          className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === "inspirations"
              ? "border-[#0B1648] text-[#0B1648]"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Globe className="h-4 w-4" />
          Global Inspirations ({inspirations.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "about" && (
        <AboutProfileForm
          key={about?.owner?.nameEn ?? "about-form"}
          initialAbout={about}
          onSaved={(updated, msg) => {
            setAbout(updated);
            if (Array.isArray(updated.engineers)) {
              setEngineers(updated.engineers);
            }
            setFeedback({ type: "success", text: msg });
          }}
          onError={(msg) => setFeedback({ type: "error", text: msg })}
        />
      )}

      {activeTab === "engineers" && (
        <DataTable
          data={engineers}
          columns={engineerColumns}
          getRowKey={(row) => row.id}
          isLoading={isLoadingAbout}
          emptyTitle="No engineers added"
          emptyDescription="Add engineering team members to display on the About page."
        />
      )}

      {activeTab === "inspirations" && (
        <DataTable
          data={inspirations}
          columns={inspirationColumns}
          getRowKey={(row) => row.id || row.slug}
          isLoading={isLoadingInspirations}
          emptyTitle="No global inspirations found"
          emptyDescription="Add global architectural benchmarks to showcase engineering standards."
        />
      )}

      {/* Engineer Modal */}
      {engineerModalOpen && (
        <EngineerFormModal
          key={editingEngineer?.id ?? "new-engineer"}
          engineer={editingEngineer}
          onClose={() => setEngineerModalOpen(false)}
          onSaved={(msg) => {
            setFeedback({ type: "success", text: msg });
            void refreshAbout();
          }}
        />
      )}

      {/* Inspiration Modal */}
      {inspirationModalOpen && (
        <InspirationFormModal
          key={editingInspiration?.id ?? "new-inspiration"}
          inspiration={editingInspiration}
          onClose={() => setInspirationModalOpen(false)}
          onSaved={(msg) => {
            setFeedback({ type: "success", text: msg });
            void refreshInspirations();
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title={
          deleteTarget?.kind === "engineer"
            ? "Remove Team Engineer"
            : "Delete Global Inspiration"
        }
        description={
          deleteTarget
            ? `Are you sure you want to permanently remove "${deleteTarget.label}"?`
            : ""
        }
        confirmLabel="Delete"
        variant="danger"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onClose={() => {
          if (!isDeleting) setDeleteTarget(null);
        }}
      />
    </div>
  );
}
