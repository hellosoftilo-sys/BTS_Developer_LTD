"use client";

import React, { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  CheckCircle2,
  Edit3,
  FileText,
  Mail,
  Phone,
  Plus,
  Trash2,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { formatDateTime } from "../../../../lib/formatters";
import {
  deleteApplicationAction,
  deleteJobOpeningAction,
  getAdminJobOpeningsList,
  getApplicationsList,
  updateJobOpeningAction,
} from "../../../../services/custom/careers.service";
import type {
  ApplicationStatus,
  IJobApplication,
  IJobOpening,
  JobDepartment,
} from "../../../../types/careers.types";
import { ConfirmModal } from "../../../common/feedback/ConfirmModal";
import { FormSelect, type ISelectOption } from "../../../common/form/FormSelect";
import { DataTable, type IDataTableColumn } from "../../../common/table/DataTable";
import { ApplicationReviewModal } from "./ApplicationReviewModal";
import { JobOpeningFormModal } from "./JobOpeningFormModal";

export interface CareersManagerProps {
  initialJobs?: IJobOpening[];
  initialApplications?: IJobApplication[];
  initialApplicationsTotal?: number;
  initialError?: string | null;
}

type ActiveTab = "jobs" | "applications";

type DeleteTarget =
  | { kind: "job"; id: string; label: string }
  | { kind: "application"; id: string; label: string };

const DEPARTMENT_FILTER_OPTIONS: ISelectOption[] = [
  { label: "All Departments", value: "" },
  { label: "Engineering", value: "engineering" },
  { label: "Architecture", value: "architecture" },
  { label: "Sales & Marketing", value: "sales-marketing" },
  { label: "Operations", value: "operations" },
];

const ACTIVE_FILTER_OPTIONS: ISelectOption[] = [
  { label: "All Statuses", value: "" },
  { label: "Active Only", value: "true" },
  { label: "Inactive Only", value: "false" },
];

const APP_STATUS_FILTER_OPTIONS: ISelectOption[] = [
  { label: "All Statuses", value: "" },
  { label: "Submitted", value: "submitted" },
  { label: "Shortlisted", value: "shortlisted" },
  { label: "Interviewed", value: "interviewed" },
  { label: "Rejected", value: "rejected" },
  { label: "Hired", value: "hired" },
];

const APP_STATUS_BADGE: Record<ApplicationStatus, string> = {
  submitted: "bg-slate-100 text-slate-700 ring-slate-300",
  shortlisted: "bg-blue-50 text-[#0B1648] ring-[#0B1648]/20",
  interviewed: "bg-amber-50 text-amber-800 ring-amber-600/20",
  rejected: "bg-red-50 text-[#C81E2B] ring-[#C81E2B]/20",
  hired: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
};

export function CareersManager({
  initialJobs = [],
  initialApplications = [],
  initialApplicationsTotal = 0,
  initialError = null,
}: CareersManagerProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ActiveTab>("jobs");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(initialError ? { type: "error", text: initialError } : null);

  // Jobs state
  const [jobs, setJobs] = useState<IJobOpening[]>(initialJobs);
  const [deptFilter, setDeptFilter] = useState<JobDepartment | "">("");
  const [activeFilter, setActiveFilter] = useState<"" | "true" | "false">("");
  const [isLoadingJobs, setIsLoadingJobs] = useState(false);
  const [togglingJobId, setTogglingJobId] = useState<string | null>(null);

  // Applications state
  const [applications, setApplications] =
    useState<IJobApplication[]>(initialApplications);
  const [applicationsTotal, setApplicationsTotal] = useState(
    initialApplicationsTotal
  );
  const [appPage, setAppPage] = useState(1);
  const [appSearch, setAppSearch] = useState("");
  const [appStatusFilter, setAppStatusFilter] = useState<
    ApplicationStatus | ""
  >("");
  const [isLoadingApps, setIsLoadingApps] = useState(false);

  // Modals
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<IJobOpening | null>(null);
  const [reviewingApp, setReviewingApp] = useState<IJobApplication | null>(
    null
  );
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const limit = 10;

  const fetchJobs = useCallback(
    async (overrides?: {
      department?: JobDepartment | "";
      isActive?: "" | "true" | "false";
      silent?: boolean;
    }) => {
      const nextDept = overrides?.department ?? deptFilter;
      const nextActive = overrides?.isActive ?? activeFilter;
      const silent = Boolean(overrides?.silent);

      if (!silent) setIsLoadingJobs(true);
      try {
        const res = await getAdminJobOpeningsList({
          department: nextDept,
          isActive: nextActive === "" ? "" : nextActive === "true",
        });
        if (res.success && Array.isArray(res.data)) {
          setJobs(res.data);
        } else if (!silent) {
          setFeedback({
            type: "error",
            text: res.message || "Failed to load job openings.",
          });
        }
      } catch {
        if (!silent) {
          setFeedback({
            type: "error",
            text: "Failed to load job openings from server.",
          });
        }
      } finally {
        if (!silent) setIsLoadingJobs(false);
      }
    },
    [deptFilter, activeFilter]
  );

  const fetchApplications = useCallback(
    async (overrides?: {
      page?: number;
      searchTerm?: string;
      status?: ApplicationStatus | "";
      silent?: boolean;
    }) => {
      const nextPage = overrides?.page ?? appPage;
      const nextSearch = overrides?.searchTerm ?? appSearch;
      const nextStatus = overrides?.status ?? appStatusFilter;
      const silent = Boolean(overrides?.silent);

      if (!silent) setIsLoadingApps(true);
      try {
        const res = await getApplicationsList({
          page: nextPage,
          limit,
          searchTerm: nextSearch,
          status: nextStatus,
        });
        if (res.success && Array.isArray(res.data)) {
          setApplications(res.data);
          setApplicationsTotal(res.meta?.total ?? res.data.length);
        } else if (!silent) {
          setFeedback({
            type: "error",
            text: res.message || "Failed to load applications.",
          });
        }
      } catch {
        if (!silent) {
          setFeedback({
            type: "error",
            text: "Failed to load applications from server.",
          });
        }
      } finally {
        if (!silent) setIsLoadingApps(false);
      }
    },
    [appPage, appSearch, appStatusFilter]
  );

  const handleToggleJobActive = async (job: IJobOpening) => {
    const nextActive = !job.isActive;
    const prevJobs = jobs;

    // Optimistic UI update
    setTogglingJobId(job.id);
    setJobs((prev) =>
      prev.map((j) => (j.id === job.id ? { ...j, isActive: nextActive } : j))
    );

    try {
      const res = await updateJobOpeningAction(job.id, {
        isActive: nextActive,
      });
      if (res.success) {
        setFeedback({
          type: "success",
          text: `"${job.titleEn}" marked as ${nextActive ? "Active" : "Inactive"}.`,
        });
        void fetchJobs({ silent: true });
        router.refresh();
      } else {
        setJobs(prevJobs);
        setFeedback({
          type: "error",
          text: res.message || "Failed to update job status.",
        });
      }
    } catch {
      setJobs(prevJobs);
      setFeedback({
        type: "error",
        text: "Unexpected error while toggling job status.",
      });
    } finally {
      setTogglingJobId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    const prevJobs = jobs;
    const prevApps = applications;
    const prevAppsTotal = applicationsTotal;

    // Optimistic removal & instant modal close
    setDeleteTarget(null);
    setIsDeleting(true);
    if (target.kind === "job") {
      setJobs((prev) => prev.filter((j) => j.id !== target.id));
    } else {
      setApplications((prev) => prev.filter((a) => a.id !== target.id));
      setApplicationsTotal((prev) => Math.max(0, prev - 1));
    }

    try {
      const res =
        target.kind === "job"
          ? await deleteJobOpeningAction(target.id)
          : await deleteApplicationAction(target.id);

      if (res.success) {
        setFeedback({
          type: "success",
          text: `${
            target.kind === "job" ? "Job opening" : "Application"
          } "${target.label}" deleted.`,
        });
        if (target.kind === "job") {
          void fetchJobs({ silent: true });
        } else {
          void fetchApplications({ silent: true });
        }
        router.refresh();
      } else {
        if (target.kind === "job") {
          setJobs(prevJobs);
        } else {
          setApplications(prevApps);
          setApplicationsTotal(prevAppsTotal);
        }
        setFeedback({
          type: "error",
          text: res.message || "Failed to delete record.",
        });
      }
    } catch {
      if (target.kind === "job") {
        setJobs(prevJobs);
      } else {
        setApplications(prevApps);
        setApplicationsTotal(prevAppsTotal);
      }
      setFeedback({
        type: "error",
        text: "Unexpected error while deleting record.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const counts = useMemo(
    () => ({
      activeJobs: jobs.filter((j) => j.isActive).length,
      shortlistedOrHired: applications.filter(
        (a) => a.status === "shortlisted" || a.status === "hired"
      ).length,
    }),
    [jobs, applications]
  );

  const jobColumns: IDataTableColumn<IJobOpening>[] = [
    {
      header: "Role",
      cell: (row) => (
        <div className="min-w-0">
          <p className="font-semibold text-[#0B1648]">{row.titleEn}</p>
          <p className="text-xs text-slate-500">{row.titleBn}</p>
          <p className="font-mono text-[11px] text-slate-400">/{row.slug}</p>
        </div>
      ),
    },
    {
      header: "Department",
      cell: (row) => (
        <div className="text-xs">
          <p className="font-semibold text-[#0B1648]">
            {row.departmentLabelEn}
          </p>
          <p className="text-slate-500">{row.departmentLabelBn}</p>
        </div>
      ),
    },
    {
      header: "Type & Location",
      cell: (row) => (
        <div className="text-xs text-slate-600">
          <p className="font-medium text-slate-800">
            {row.employmentTypeEn} • {row.experienceEn}
          </p>
          <p className="text-[11px] text-slate-500">{row.locationEn}</p>
        </div>
      ),
    },
    {
      header: "Visibility",
      cell: (row) => (
        <button
          type="button"
          disabled={togglingJobId === row.id}
          onClick={() => handleToggleJobActive(row)}
          className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ring-1 ring-inset transition-colors disabled:opacity-50 ${
            row.isActive
              ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20 hover:bg-emerald-100"
              : "bg-slate-100 text-slate-600 ring-slate-300 hover:bg-slate-200"
          }`}
        >
          {row.isActive ? (
            <CheckCircle2 className="h-3.5 w-3.5" />
          ) : (
            <XCircle className="h-3.5 w-3.5" />
          )}
          {row.isActive ? "Active" : "Inactive"}
        </button>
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
              setEditingJob(row);
              setJobModalOpen(true);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B1648] hover:bg-slate-50"
          >
            <Edit3 className="h-3.5 w-3.5" />
            Edit
          </button>
          <button
            type="button"
            onClick={() =>
              setDeleteTarget({ kind: "job", id: row.id, label: row.titleEn })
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

  const applicationColumns: IDataTableColumn<IJobApplication>[] = [
    {
      header: "Candidate",
      cell: (row) => (
        <div className="min-w-0">
          <p className="font-semibold text-[#0B1648]">{row.fullName}</p>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3 w-3 text-slate-400" />
              {row.phone}
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="h-3 w-3 text-slate-400" />
              {row.email}
            </span>
          </div>
        </div>
      ),
    },
    {
      header: "Position & Exp",
      cell: (row) => (
        <div className="text-xs">
          <p className="font-semibold text-[#0B1648]">{row.position}</p>
          <p className="text-slate-500">{row.experienceYears}</p>
        </div>
      ),
    },
    {
      header: "CV / Resume",
      cell: (row) => (
        <a
          href={row.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#0B1648] hover:bg-slate-50"
        >
          <FileText className="h-3.5 w-3.5 text-[#C81E2B]" />
          <span className="max-w-[140px] truncate">
            {row.cvOriginalName || "View CV"}
          </span>
        </a>
      ),
    },
    {
      header: "Status",
      cell: (row) => (
        <span
          className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold capitalize ring-1 ring-inset ${
            APP_STATUS_BADGE[row.status] ?? "bg-slate-100 text-slate-700"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      header: "Applied",
      cell: (row) => (
        <span className="text-xs text-slate-500">
          {formatDateTime(row.createdAt)}
        </span>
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
            onClick={() => setReviewingApp(row)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B1648] hover:bg-slate-50"
          >
            <Edit3 className="h-3.5 w-3.5" />
            Review
          </button>
          <button
            type="button"
            onClick={() =>
              setDeleteTarget({
                kind: "application",
                id: row.id,
                label: row.fullName,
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
            Careers &amp; Applications
          </h1>
          <p className="mt-1 text-[13.5px] leading-relaxed text-slate-500">
            Manage bilingual job openings by department and review candidate CV submissions.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingJob(null);
            setJobModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1648] px-4 py-2 text-[13.5px] font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-colors hover:bg-[#0B1648]/90"
        >
          <Plus className="h-4 w-4" />
          Add Job Opening
        </button>
      </div>

      {/* Summary Cards (zero gradients) */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            Job Openings
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-slate-900">
            {jobs.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            Active Openings
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-emerald-700">
            {counts.activeJobs}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            Total Applications
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-slate-900">
            {applicationsTotal}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            Shortlisted / Hired (Page)
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-[#C81E2B]">
            {counts.shortlistedOrHired}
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
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab("jobs")}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === "jobs"
              ? "border-[#0B1648] text-[#0B1648]"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Briefcase className="h-4 w-4" />
          Job Openings ({jobs.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("applications")}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === "applications"
              ? "border-[#0B1648] text-[#0B1648]"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Users className="h-4 w-4" />
          Applications ({applicationsTotal})
        </button>
      </div>

      {activeTab === "jobs" ? (
        <DataTable
          data={jobs}
          columns={jobColumns}
          getRowKey={(row) => row.id || row.slug}
          isLoading={isLoadingJobs}
          filters={
            <div className="flex flex-wrap items-center gap-2">
              <FormSelect
                aria-label="Filter by department"
                value={deptFilter}
                onChange={(e) => {
                  const val = e.target.value as JobDepartment | "";
                  setDeptFilter(val);
                  void fetchJobs({ department: val });
                }}
                options={DEPARTMENT_FILTER_OPTIONS}
                className="w-44"
              />
              <FormSelect
                aria-label="Filter by active status"
                value={activeFilter}
                onChange={(e) => {
                  const val = e.target.value as "" | "true" | "false";
                  setActiveFilter(val);
                  void fetchJobs({ isActive: val });
                }}
                options={ACTIVE_FILTER_OPTIONS}
                className="w-36"
              />
            </div>
          }
          emptyTitle="No job openings found"
          emptyDescription="Create your first bilingual job opening or adjust the department/status filters."
        />
      ) : (
        <DataTable
          data={applications}
          columns={applicationColumns}
          getRowKey={(row) => row.id}
          isLoading={isLoadingApps}
          searchValue={appSearch}
          onSearchChange={(val) => {
            setAppSearch(val);
            setAppPage(1);
            void fetchApplications({ page: 1, searchTerm: val });
          }}
          searchPlaceholder="Search candidates by name, email, position..."
          filters={
            <FormSelect
              aria-label="Filter by application status"
              value={appStatusFilter}
              onChange={(e) => {
                const val = e.target.value as ApplicationStatus | "";
                setAppStatusFilter(val);
                setAppPage(1);
                void fetchApplications({ page: 1, status: val });
              }}
              options={APP_STATUS_FILTER_OPTIONS}
              className="w-40"
            />
          }
          page={appPage}
          limit={limit}
          total={applicationsTotal}
          onPageChange={(nextPage) => {
            setAppPage(nextPage);
            void fetchApplications({ page: nextPage });
          }}
          emptyTitle="No applications found"
          emptyDescription="No candidate applications match your current search or status filter."
        />
      )}

      {/* Job Create/Edit Modal */}
      {jobModalOpen && (
        <JobOpeningFormModal
          key={editingJob?.id ?? "new-job"}
          job={editingJob}
          onClose={() => setJobModalOpen(false)}
          onSaved={(msg, savedJob) => {
            if (savedJob) {
              setJobs((prev) => {
                const exists = prev.some((j) => j.id === savedJob.id);
                return exists
                  ? prev.map((j) => (j.id === savedJob.id ? savedJob : j))
                  : [savedJob, ...prev];
              });
            }
            setFeedback({ type: "success", text: msg });
            void fetchJobs({ silent: true });
            router.refresh();
          }}
        />
      )}

      {/* Application Review Modal */}
      {reviewingApp && (
        <ApplicationReviewModal
          key={reviewingApp.id}
          application={reviewingApp}
          onClose={() => setReviewingApp(null)}
          onSaved={(msg, updatedApp) => {
            if (updatedApp) {
              setApplications((prev) =>
                prev.map((a) => (a.id === updatedApp.id ? updatedApp : a))
              );
            }
            setFeedback({ type: "success", text: msg });
            void fetchApplications({ silent: true });
            router.refresh();
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title={
          deleteTarget?.kind === "job"
            ? "Delete Job Opening"
            : "Delete Application"
        }
        description={
          deleteTarget
            ? deleteTarget.kind === "job"
              ? `Are you sure you want to delete "${deleteTarget.label}"? Existing applications will be preserved with a null job reference.`
              : `Are you sure you want to delete the application from "${deleteTarget.label}"? This will also delete the stored CV file.`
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
