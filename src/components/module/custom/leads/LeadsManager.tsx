"use client";

import React, { useCallback, useMemo, useState } from "react";
import {
  Building2,
  Calendar,
  Edit3,
  Inbox,
  Mail,
  Phone,
  Trash2,
  X,
} from "lucide-react";
import { formatDateTime } from "../../../../lib/formatters";
import {
  deleteInquiryAction,
  deleteSiteVisitAction,
  getInquiriesList,
  getSiteVisitsList,
} from "../../../../services/custom/leads.service";
import type {
  IInquiry,
  ISiteVisit,
  InquiryStatus,
  InquiryType,
  SiteVisitStatus,
} from "../../../../types/leads.types";
import { ConfirmModal } from "../../../common/feedback/ConfirmModal";
import { FormSelect, type ISelectOption } from "../../../common/form/FormSelect";
import { DataTable, type IDataTableColumn } from "../../../common/table/DataTable";
import {
  LeadFollowUpModal,
  type LeadFollowUpTarget,
} from "./LeadFollowUpModal";

export interface LeadsManagerProps {
  initialInquiries?: IInquiry[];
  initialInquiriesTotal?: number;
  initialVisits?: ISiteVisit[];
  initialVisitsTotal?: number;
  initialError?: string | null;
}

type ActiveTab = "inquiries" | "siteVisits";

type DeleteTarget =
  | { kind: "inquiry"; id: string; label: string }
  | { kind: "siteVisit"; id: string; label: string };

const INQUIRY_TYPE_OPTIONS: ISelectOption[] = [
  { label: "All Types", value: "" },
  { label: "Buy", value: "buy" },
  { label: "Joint Venture (JV)", value: "jv" },
  { label: "Commercial", value: "commercial" },
  { label: "General", value: "general" },
];

const INQUIRY_STATUS_OPTIONS: ISelectOption[] = [
  { label: "All Statuses", value: "" },
  { label: "New", value: "new" },
  { label: "Contacted", value: "contacted" },
  { label: "Qualified", value: "qualified" },
  { label: "Closed", value: "closed" },
];

const VISIT_STATUS_OPTIONS: ISelectOption[] = [
  { label: "All Statuses", value: "" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

const INQUIRY_STATUS_BADGE: Record<InquiryStatus, string> = {
  new: "bg-red-50 text-[#C81E2B] ring-[#C81E2B]/20",
  contacted: "bg-blue-50 text-[#0B1648] ring-[#0B1648]/20",
  qualified: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  closed: "bg-slate-100 text-slate-600 ring-slate-300",
};

const INQUIRY_TYPE_BADGE: Record<InquiryType, string> = {
  buy: "bg-slate-100 text-[#0B1648] ring-slate-300",
  jv: "bg-amber-50 text-amber-800 ring-amber-600/20",
  commercial: "bg-blue-50 text-[#0B1648] ring-[#0B1648]/20",
  general: "bg-slate-100 text-slate-700 ring-slate-300",
};

const VISIT_STATUS_BADGE: Record<SiteVisitStatus, string> = {
  pending: "bg-amber-50 text-amber-800 ring-amber-600/20",
  confirmed: "bg-blue-50 text-[#0B1648] ring-[#0B1648]/20",
  completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  cancelled: "bg-red-50 text-[#C81E2B] ring-[#C81E2B]/20",
};

export function LeadsManager({
  initialInquiries = [],
  initialInquiriesTotal = 0,
  initialVisits = [],
  initialVisitsTotal = 0,
  initialError = null,
}: LeadsManagerProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("inquiries");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(initialError ? { type: "error", text: initialError } : null);

  // Inquiries state
  const [inquiries, setInquiries] = useState<IInquiry[]>(initialInquiries);
  const [inquiriesTotal, setInquiriesTotal] = useState(initialInquiriesTotal);
  const [inqPage, setInqPage] = useState(1);
  const [inqSearch, setInqSearch] = useState("");
  const [inqTypeFilter, setInqTypeFilter] = useState<InquiryType | "">("");
  const [inqStatusFilter, setInqStatusFilter] = useState<InquiryStatus | "">(
    ""
  );
  const [isLoadingInq, setIsLoadingInq] = useState(false);

  // Site Visits state
  const [visits, setVisits] = useState<ISiteVisit[]>(initialVisits);
  const [visitsTotal, setVisitsTotal] = useState(initialVisitsTotal);
  const [visitPage, setVisitPage] = useState(1);
  const [visitSearch, setVisitSearch] = useState("");
  const [visitStatusFilter, setVisitStatusFilter] = useState<
    SiteVisitStatus | ""
  >("");
  const [isLoadingVisits, setIsLoadingVisits] = useState(false);

  const [followUpTarget, setFollowUpTarget] =
    useState<LeadFollowUpTarget | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const limit = 10;

  const fetchInquiries = useCallback(
    async (overrides?: {
      page?: number;
      searchTerm?: string;
      inquiryType?: InquiryType | "";
      status?: InquiryStatus | "";
    }) => {
      const nextPage = overrides?.page ?? inqPage;
      const nextSearch = overrides?.searchTerm ?? inqSearch;
      const nextType = overrides?.inquiryType ?? inqTypeFilter;
      const nextStatus = overrides?.status ?? inqStatusFilter;

      setIsLoadingInq(true);
      try {
        const res = await getInquiriesList({
          page: nextPage,
          limit,
          searchTerm: nextSearch,
          inquiryType: nextType,
          status: nextStatus,
        });
        if (res.success && Array.isArray(res.data)) {
          setInquiries(res.data);
          setInquiriesTotal(res.meta?.total ?? res.data.length);
        } else {
          setFeedback({
            type: "error",
            text: res.message || "Failed to load inquiries.",
          });
        }
      } catch {
        setFeedback({
          type: "error",
          text: "Failed to load inquiries from server.",
        });
      } finally {
        setIsLoadingInq(false);
      }
    },
    [inqPage, inqSearch, inqTypeFilter, inqStatusFilter]
  );

  const fetchVisits = useCallback(
    async (overrides?: {
      page?: number;
      searchTerm?: string;
      status?: SiteVisitStatus | "";
    }) => {
      const nextPage = overrides?.page ?? visitPage;
      const nextSearch = overrides?.searchTerm ?? visitSearch;
      const nextStatus = overrides?.status ?? visitStatusFilter;

      setIsLoadingVisits(true);
      try {
        const res = await getSiteVisitsList({
          page: nextPage,
          limit,
          searchTerm: nextSearch,
          status: nextStatus,
        });
        if (res.success && Array.isArray(res.data)) {
          setVisits(res.data);
          setVisitsTotal(res.meta?.total ?? res.data.length);
        } else {
          setFeedback({
            type: "error",
            text: res.message || "Failed to load site visits.",
          });
        }
      } catch {
        setFeedback({
          type: "error",
          text: "Failed to load site visits from server.",
        });
      } finally {
        setIsLoadingVisits(false);
      }
    },
    [visitPage, visitSearch, visitStatusFilter]
  );

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res =
        deleteTarget.kind === "inquiry"
          ? await deleteInquiryAction(deleteTarget.id)
          : await deleteSiteVisitAction(deleteTarget.id);

      if (res.success) {
        setFeedback({
          type: "success",
          text: `${
            deleteTarget.kind === "inquiry" ? "Inquiry" : "Site visit"
          } from "${deleteTarget.label}" deleted.`,
        });
        const kind = deleteTarget.kind;
        setDeleteTarget(null);
        if (kind === "inquiry") {
          setInqPage(1);
          await fetchInquiries({ page: 1 });
        } else {
          setVisitPage(1);
          await fetchVisits({ page: 1 });
        }
      } else {
        setFeedback({
          type: "error",
          text: res.message || "Failed to delete record.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Unexpected error while deleting record.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const summaryCounts = useMemo(
    () => ({
      newInquiries: inquiries.filter((i) => i.status === "new").length,
      pendingVisits: visits.filter((v) => v.status === "pending").length,
    }),
    [inquiries, visits]
  );

  const inquiryColumns: IDataTableColumn<IInquiry>[] = [
    {
      header: "Contact",
      cell: (row) => (
        <div className="min-w-0">
          <p className="font-semibold text-[#0B1648]">{row.name}</p>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3 w-3 text-slate-400" />
              {row.phone}
            </span>
            {row.email && (
              <span className="inline-flex items-center gap-1">
                <Mail className="h-3 w-3 text-slate-400" />
                {row.email}
              </span>
            )}
          </div>
        </div>
      ),
    },
    {
      header: "Type",
      cell: (row) => (
        <span
          className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold uppercase ring-1 ring-inset ${
            INQUIRY_TYPE_BADGE[row.inquiryType] ?? "bg-slate-100 text-slate-700"
          }`}
        >
          {row.inquiryType}
        </span>
      ),
    },
    {
      header: "Message & Notes",
      cell: (row) => (
        <div className="max-w-xs space-y-0.5 text-xs">
          <p className="line-clamp-2 text-slate-700">
            {row.message || "—"}
          </p>
          {row.adminNotes && (
            <p className="line-clamp-1 font-medium text-[#0B1648]">
              Note: {row.adminNotes}
            </p>
          )}
        </div>
      ),
    },
    {
      header: "Status",
      cell: (row) => (
        <span
          className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold capitalize ring-1 ring-inset ${
            INQUIRY_STATUS_BADGE[row.status] ?? "bg-slate-100 text-slate-700"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      header: "Received",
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
            onClick={() => setFollowUpTarget({ kind: "inquiry", item: row })}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B1648] transition-colors hover:bg-slate-50"
          >
            <Edit3 className="h-3.5 w-3.5" />
            Update
          </button>
          <button
            type="button"
            onClick={() =>
              setDeleteTarget({ kind: "inquiry", id: row.id, label: row.name })
            }
            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#C81E2B] transition-colors hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>
        </div>
      ),
    },
  ];

  const visitColumns: IDataTableColumn<ISiteVisit>[] = [
    {
      header: "Visitor",
      cell: (row) => (
        <div className="min-w-0">
          <p className="font-semibold text-[#0B1648]">{row.name}</p>
          <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500">
            <Phone className="h-3 w-3 text-slate-400" />
            {row.phone}
          </p>
        </div>
      ),
    },
    {
      header: "Property",
      cell: (row) => (
        <div className="max-w-[200px]">
          <p className="flex items-center gap-1 truncate text-xs font-semibold text-[#0B1648]">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{row.propertyTitle}</span>
          </p>
          {row.propertyId && (
            <p className="truncate pl-4.5 font-mono text-[11px] text-slate-400">
              {row.propertyId}
            </p>
          )}
        </div>
      ),
    },
    {
      header: "Preferred Date",
      cell: (row) => (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-700">
          <Calendar className="h-3.5 w-3.5 text-[#C81E2B]" />
          {row.visitDate || "Flexible"}
        </span>
      ),
    },
    {
      header: "Message & Notes",
      cell: (row) => (
        <div className="max-w-xs space-y-0.5 text-xs">
          <p className="line-clamp-2 text-slate-700">
            {row.message || "—"}
          </p>
          {row.adminNotes && (
            <p className="line-clamp-1 font-medium text-[#0B1648]">
              Note: {row.adminNotes}
            </p>
          )}
        </div>
      ),
    },
    {
      header: "Status",
      cell: (row) => (
        <span
          className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold capitalize ring-1 ring-inset ${
            VISIT_STATUS_BADGE[row.status] ?? "bg-slate-100 text-slate-700"
          }`}
        >
          {row.status}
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
            onClick={() => setFollowUpTarget({ kind: "siteVisit", item: row })}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B1648] transition-colors hover:bg-slate-50"
          >
            <Edit3 className="h-3.5 w-3.5" />
            Update
          </button>
          <button
            type="button"
            onClick={() =>
              setDeleteTarget({
                kind: "siteVisit",
                id: row.id,
                label: row.name,
              })
            }
            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#C81E2B] transition-colors hover:bg-red-50"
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
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
          Leads &amp; Site Visits
        </h1>
        <p className="mt-1 text-[13.5px] leading-relaxed text-slate-500">
          Track public contact/JV inquiries and property site-visit bookings for CRM follow-up.
        </p>
      </div>

      {/* Summary Cards (zero gradients) */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            Total Inquiries
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-slate-900">
            {inquiriesTotal}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            New Inquiries (Page)
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-[#C81E2B]">
            {summaryCounts.newInquiries}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            Total Site Visits
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-slate-900">
            {visitsTotal}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            Pending Visits (Page)
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-amber-700">
            {summaryCounts.pendingVisits}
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

      {/* Tab Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab("inquiries")}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === "inquiries"
              ? "border-[#0B1648] text-[#0B1648]"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Inbox className="h-4 w-4" />
          Inquiries ({inquiriesTotal})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("siteVisits")}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === "siteVisits"
              ? "border-[#0B1648] text-[#0B1648]"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Calendar className="h-4 w-4" />
          Site Visits ({visitsTotal})
        </button>
      </div>

      {/* Active Table */}
      {activeTab === "inquiries" ? (
        <DataTable
          data={inquiries}
          columns={inquiryColumns}
          getRowKey={(row) => row.id}
          isLoading={isLoadingInq}
          searchValue={inqSearch}
          onSearchChange={(val) => {
            setInqSearch(val);
            setInqPage(1);
            void fetchInquiries({ page: 1, searchTerm: val });
          }}
          searchPlaceholder="Search inquiries by name, phone, email..."
          filters={
            <div className="flex flex-wrap items-center gap-2">
              <FormSelect
                aria-label="Filter by inquiry type"
                value={inqTypeFilter}
                onChange={(e) => {
                  const val = e.target.value as InquiryType | "";
                  setInqTypeFilter(val);
                  setInqPage(1);
                  void fetchInquiries({ page: 1, inquiryType: val });
                }}
                options={INQUIRY_TYPE_OPTIONS}
                className="w-40"
              />
              <FormSelect
                aria-label="Filter by inquiry status"
                value={inqStatusFilter}
                onChange={(e) => {
                  const val = e.target.value as InquiryStatus | "";
                  setInqStatusFilter(val);
                  setInqPage(1);
                  void fetchInquiries({ page: 1, status: val });
                }}
                options={INQUIRY_STATUS_OPTIONS}
                className="w-36"
              />
            </div>
          }
          page={inqPage}
          limit={limit}
          total={inquiriesTotal}
          onPageChange={(nextPage) => {
            setInqPage(nextPage);
            void fetchInquiries({ page: nextPage });
          }}
          emptyTitle="No inquiries found"
          emptyDescription="No contact or JV inquiries match your current search or filter."
        />
      ) : (
        <DataTable
          data={visits}
          columns={visitColumns}
          getRowKey={(row) => row.id}
          isLoading={isLoadingVisits}
          searchValue={visitSearch}
          onSearchChange={(val) => {
            setVisitSearch(val);
            setVisitPage(1);
            void fetchVisits({ page: 1, searchTerm: val });
          }}
          searchPlaceholder="Search site visits by visitor, phone, property..."
          filters={
            <FormSelect
              aria-label="Filter by visit status"
              value={visitStatusFilter}
              onChange={(e) => {
                const val = e.target.value as SiteVisitStatus | "";
                setVisitStatusFilter(val);
                setVisitPage(1);
                void fetchVisits({ page: 1, status: val });
              }}
              options={VISIT_STATUS_OPTIONS}
              className="w-40"
            />
          }
          page={visitPage}
          limit={limit}
          total={visitsTotal}
          onPageChange={(nextPage) => {
            setVisitPage(nextPage);
            void fetchVisits({ page: nextPage });
          }}
          emptyTitle="No site visits found"
          emptyDescription="No property site-visit bookings match your current search or filter."
        />
      )}

      {/* Follow-Up Modal */}
      {followUpTarget && (
        <LeadFollowUpModal
          key={`${followUpTarget.kind}-${followUpTarget.item.id}`}
          target={followUpTarget}
          onClose={() => setFollowUpTarget(null)}
          onSaved={(msg) => {
            setFeedback({ type: "success", text: msg });
            if (followUpTarget.kind === "inquiry") {
              void fetchInquiries();
            } else {
              void fetchVisits();
            }
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title={
          deleteTarget?.kind === "inquiry"
            ? "Delete Inquiry"
            : "Delete Site Visit"
        }
        description={
          deleteTarget
            ? `Are you sure you want to permanently delete this ${
                deleteTarget.kind === "inquiry" ? "inquiry" : "site visit booking"
              } from "${deleteTarget.label}"?`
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
