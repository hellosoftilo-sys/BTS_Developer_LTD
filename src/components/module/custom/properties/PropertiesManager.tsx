"use client";

import React, { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Building2,
  Eye,
  Loader2,
  Pencil,
  Plus,
  Star,
  Trash2,
  X,
} from "lucide-react";
import {
  createPropertyDraftAction,
  deletePropertyAction,
  getAdminPropertiesList,
  updatePropertyAction,
} from "../../../../services/custom/property.service";
import type {
  IProperty,
  PropertyCategory,
  PropertyPublicationStatus,
  PropertyStatus,
} from "../../../../types/property.types";
import { ConfirmModal } from "../../../common/feedback/ConfirmModal";
import { FormSelect, type ISelectOption } from "../../../common/form/FormSelect";
import { DataTable, type IDataTableColumn } from "../../../common/table/DataTable";
import { resolvePublicationStatus } from "./propertyFormUtils";

export interface PropertiesManagerProps {
  initialProperties?: IProperty[];
  initialTotal?: number;
  initialError?: string | null;
}

type PublicationTab = "ALL" | "PUBLISHED" | "DRAFT";

const PUBLICATION_TABS: Array<{ id: PublicationTab; label: string }> = [
  { id: "ALL", label: "All" },
  { id: "PUBLISHED", label: "Published" },
  { id: "DRAFT", label: "Drafts" },
];

const CATEGORY_FILTER_OPTIONS: ISelectOption[] = [
  { label: "All Categories", value: "" },
  { label: "Residential", value: "residential" },
  { label: "Commercial", value: "commercial" },
  { label: "Land", value: "land" },
];

const STATUS_FILTER_OPTIONS: ISelectOption[] = [
  { label: "All Stages", value: "" },
  { label: "Ongoing", value: "ongoing" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Ready", value: "ready" },
];

const FEATURED_FILTER_OPTIONS: ISelectOption[] = [
  { label: "All Visibility", value: "" },
  { label: "Featured Only", value: "true" },
  { label: "Standard Only", value: "false" },
];

const STATUS_BADGE: Record<PropertyStatus, string> = {
  ongoing: "bg-blue-50 text-[#0B1648] ring-[#0B1648]/20",
  upcoming: "bg-amber-50 text-amber-800 ring-amber-600/20",
  ready: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
};

const CATEGORY_BADGE: Record<PropertyCategory, string> = {
  residential: "bg-slate-100 text-[#0B1648] ring-slate-300",
  commercial: "bg-red-50 text-[#C81E2B] ring-[#C81E2B]/20",
  land: "bg-slate-100 text-slate-700 ring-slate-300",
};

const PUBLICATION_BADGE: Record<PropertyPublicationStatus, string> = {
  PUBLISHED: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  DRAFT: "bg-amber-50 text-amber-800 ring-amber-600/20",
};

export function PropertiesManager({
  initialProperties = [],
  initialTotal = 0,
  initialError = null,
}: PropertiesManagerProps) {
  const router = useRouter();

  const [properties, setProperties] = useState<IProperty[]>(initialProperties);
  const [total, setTotal] = useState<number>(initialTotal);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [publicationTab, setPublicationTab] = useState<PublicationTab>("ALL");
  const [categoryFilter, setCategoryFilter] = useState<PropertyCategory | "">("");
  const [statusFilter, setStatusFilter] = useState<PropertyStatus | "">("");
  const [featuredFilter, setFeaturedFilter] = useState<"" | "true" | "false">("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCreatingDraft, setIsCreatingDraft] = useState(false);

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(initialError ? { type: "error", text: initialError } : null);

  const [deleteTarget, setDeleteTarget] = useState<IProperty | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reorderingId, setReorderingId] = useState<string | null>(null);

  const fetchProperties = useCallback(
    async (overrides?: {
      page?: number;
      searchTerm?: string;
      publicationTab?: PublicationTab;
      category?: PropertyCategory | "";
      status?: PropertyStatus | "";
      featured?: "" | "true" | "false";
      silent?: boolean;
    }) => {
      const nextPage = overrides?.page ?? page;
      const nextSearch = overrides?.searchTerm ?? searchTerm;
      const nextPubTab = overrides?.publicationTab ?? publicationTab;
      const nextCategory = overrides?.category ?? categoryFilter;
      const nextStatus = overrides?.status ?? statusFilter;
      const nextFeatured = overrides?.featured ?? featuredFilter;
      const silent = Boolean(overrides?.silent);

      if (!silent) setIsLoading(true);
      try {
        const res = await getAdminPropertiesList({
          page: nextPage,
          limit,
          searchTerm: nextSearch,
          publicationStatus: nextPubTab === "ALL" ? "" : nextPubTab,
          category: nextCategory,
          status: nextStatus,
          isFeatured:
            nextFeatured === "" ? "" : nextFeatured === "true",
        });

        if (res.success && Array.isArray(res.data)) {
          setProperties(res.data);
          setTotal(res.meta?.total ?? res.data.length);
        } else if (!silent) {
          setFeedback({
            type: "error",
            text: res.message || "Failed to load properties.",
          });
        }
      } catch {
        if (!silent) {
          setFeedback({
            type: "error",
            text: "Failed to load properties from server.",
          });
        }
      } finally {
        if (!silent) setIsLoading(false);
      }
    },
    [
      page,
      limit,
      searchTerm,
      publicationTab,
      categoryFilter,
      statusFilter,
      featuredFilter,
    ]
  );

  const handleCreateDraft = async () => {
    setIsCreatingDraft(true);
    setFeedback(null);
    try {
      const res = await createPropertyDraftAction();
      if (res.success && res.data?.id) {
        try {
          sessionStorage.setItem(
            `bts_property_draft_${res.data.id}`,
            JSON.stringify(res.data)
          );
        } catch {
          // Ignore storage quota errors
        }
        router.push(`/dashboard/properties/${encodeURIComponent(res.data.id)}/edit`);
        return;
      }
      setFeedback({
        type: "error",
        text: res.message || "Failed to create property draft.",
      });
    } catch {
      setFeedback({
        type: "error",
        text: "Unexpected error while creating property draft.",
      });
    } finally {
      setIsCreatingDraft(false);
    }
  };

  const handleOpenPreview = (row: IProperty) => {
    const targetId = row.id || row.slug;
    if (!targetId) return;
    router.push(`/admin/properties/${encodeURIComponent(targetId)}`);
  };

  const handleOpenEdit = (row: IProperty) => {
    const targetId = row.id || row.slug;
    if (!targetId) return;
    router.push(`/dashboard/properties/${encodeURIComponent(targetId)}/edit`);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    const prevProperties = properties;
    const prevTotal = total;

    // Optimistic instant removal & modal close
    setDeleteTarget(null);
    setIsDeleting(true);
    setProperties((prev) => prev.filter((p) => p.id !== target.id));
    setTotal((prev) => Math.max(0, prev - 1));

    try {
      const res = await deletePropertyAction(target.id);
      if (res.success) {
        setFeedback({
          type: "success",
          text: `Property "${target.titleEn || "Untitled Draft"}" deleted successfully.`,
        });
        void fetchProperties({ silent: true });
        router.refresh();
      } else {
        setProperties(prevProperties);
        setTotal(prevTotal);
        setFeedback({
          type: "error",
          text: res.message || "Failed to delete property.",
        });
      }
    } catch {
      setProperties(prevProperties);
      setTotal(prevTotal);
      setFeedback({
        type: "error",
        text: "Unexpected error while deleting property.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  // Client-side guard in case backend hasn't implemented publicationStatus query filtering yet
  const visibleProperties = useMemo(() => {
    const base =
      publicationTab === "ALL"
        ? properties
        : properties.filter(
            (p) => resolvePublicationStatus(p) === publicationTab
          );
    return [...base].sort(
      (a, b) => (a.sortOrder ?? 9999) - (b.sortOrder ?? 9999)
    );
  }, [properties, publicationTab]);

  const handleMoveOrder = async (row: IProperty, direction: "up" | "down") => {
    const idx = visibleProperties.findIndex((p) => p.id === row.id);
    if (idx === -1) return;
    const targetIdx = direction === "up" ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= visibleProperties.length) return;

    const current = visibleProperties[idx];
    const neighbor = visibleProperties[targetIdx];
    const currentOrder = current.sortOrder ?? idx + 1;
    const neighborOrder = neighbor.sortOrder ?? targetIdx + 1;
    const nextCurrentOrder =
      currentOrder === neighborOrder
        ? direction === "up"
          ? Math.max(0, currentOrder - 1)
          : currentOrder + 1
        : neighborOrder;
    const nextNeighborOrder =
      currentOrder === neighborOrder ? currentOrder : currentOrder;

    setReorderingId(row.id);
    setFeedback(null);
    setProperties((prev) =>
      prev.map((p) => {
        if (p.id === current.id) return { ...p, sortOrder: nextCurrentOrder };
        if (p.id === neighbor.id) return { ...p, sortOrder: nextNeighborOrder };
        return p;
      })
    );

    try {
      const [resA, resB] = await Promise.all([
        updatePropertyAction(current.id, { sortOrder: nextCurrentOrder }),
        updatePropertyAction(neighbor.id, { sortOrder: nextNeighborOrder }),
      ]);
      if (!resA.success || !resB.success) {
        setFeedback({
          type: "error",
          text: resA.message || resB.message || "Failed to update property order.",
        });
        await fetchProperties();
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Failed to update property order.",
      });
      await fetchProperties();
    } finally {
      setReorderingId(null);
    }
  };

  const counts = useMemo(() => {
    return {
      ongoing: visibleProperties.filter((p) => p.status === "ongoing").length,
      upcoming: visibleProperties.filter((p) => p.status === "upcoming").length,
      ready: visibleProperties.filter((p) => p.status === "ready").length,
      drafts: properties.filter((p) => resolvePublicationStatus(p) === "DRAFT")
        .length,
    };
  }, [properties, visibleProperties]);

  const columns: IDataTableColumn<IProperty>[] = [
    {
      header: "Order",
      headerClassName: "w-[88px] text-center",
      className: "w-[88px] px-2 text-center whitespace-nowrap",
      cell: (row) => {
        const idx = visibleProperties.findIndex((p) => p.id === row.id);
        const isFirst = idx <= 0;
        const isLast = idx === -1 || idx >= visibleProperties.length - 1;
        const isBusy = reorderingId !== null;
        return (
          <div className="inline-flex items-center justify-center gap-1">
            <span className="min-w-[16px] text-center font-mono text-[12px] font-medium tabular-nums text-slate-600">
              {row.sortOrder ?? idx + 1}
            </span>
            <div className="inline-flex items-center gap-0.5">
              <button
                type="button"
                disabled={isFirst || isBusy}
                onClick={() => void handleMoveOrder(row, "up")}
                title="Move up"
                aria-label={`Move ${row.titleEn || "property"} up`}
                className="inline-flex h-5 w-5 items-center justify-center rounded border border-slate-200/80 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-[#0B1648] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowUp className="h-3 w-3" />
              </button>
              <button
                type="button"
                disabled={isLast || isBusy}
                onClick={() => void handleMoveOrder(row, "down")}
                title="Move down"
                aria-label={`Move ${row.titleEn || "property"} down`}
                className="inline-flex h-5 w-5 items-center justify-center rounded border border-slate-200/80 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-[#0B1648] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowDown className="h-3 w-3" />
              </button>
            </div>
          </div>
        );
      },
    },
    {
      header: "Property",
      headerClassName: "w-[34%] text-left",
      className: "w-[34%] text-left",
      cell: (row) => (
        <button
          type="button"
          onClick={() => handleOpenPreview(row)}
          className="group flex w-full min-w-0 items-center gap-3 text-left"
        >
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
            {row.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={row.image}
                alt={row.titleEn || "Property"}
                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Building2 className="h-4 w-4 text-slate-400" />
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-[13.5px] font-semibold leading-snug text-[#0B1648] group-hover:underline">
                {row.titleEn || "Untitled Draft"}
              </p>
              {row.isFeatured && (
                <Star
                  className="h-3.5 w-3.5 shrink-0 fill-[#C81E2B] text-[#C81E2B]"
                  aria-label="Featured"
                />
              )}
            </div>
            <p className="mt-0.5 truncate text-xs leading-snug text-slate-500">
              {row.titleBn || "—"}
            </p>
          </div>
        </button>
      ),
    },
    {
      header: "Category",
      headerClassName: "w-[13%] text-left",
      className: "w-[13%] text-left whitespace-nowrap",
      cell: (row) => (
        <span
          className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${
            CATEGORY_BADGE[row.category] ?? "bg-slate-100 text-slate-700 ring-slate-300"
          }`}
        >
          {row.category || "—"}
        </span>
      ),
    },
    {
      header: "Stage",
      headerClassName: "w-[13%] text-left",
      className: "w-[13%] text-left whitespace-nowrap",
      cell: (row) => (
        <span
          className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${
            STATUS_BADGE[row.status] ?? "bg-slate-100 text-slate-700 ring-slate-300"
          }`}
        >
          {row.status || "—"}
        </span>
      ),
    },
    {
      header: "Status",
      headerClassName: "w-[12%] text-left",
      className: "w-[12%] text-left whitespace-nowrap",
      cell: (row) => {
        const pubStatus = resolvePublicationStatus(row);
        return (
          <span
            className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${PUBLICATION_BADGE[pubStatus]}`}
          >
            {pubStatus === "PUBLISHED" ? "Published" : "Draft"}
          </span>
        );
      },
    },
    {
      header: "Actions",
      headerClassName: "w-[160px] text-right",
      className: "w-[160px] text-right whitespace-nowrap",
      cell: (row) => (
        <div className="inline-flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => handleOpenPreview(row)}
            title="Preview Property"
            aria-label={`Preview ${row.titleEn || "property"}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B1648] transition-colors hover:bg-slate-50"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleOpenEdit(row)}
            title="Edit Property"
            aria-label={`Edit ${row.titleEn || "property"}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B1648] transition-colors hover:bg-slate-50"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            title="Delete Property"
            aria-label={`Delete ${row.titleEn || "property"}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-white text-[#C81E2B] transition-colors hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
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
            Properties Portfolio
          </h1>
          <p className="mt-1 text-[13.5px] leading-relaxed text-slate-500">
            Manage bilingual residential, commercial, and land projects with auto-saved drafts, media, and floor plans.
          </p>
        </div>
        <button
          type="button"
          disabled={isCreatingDraft}
          onClick={() => void handleCreateDraft()}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1648] px-4 py-2 text-[13.5px] font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-colors hover:bg-[#0B1648]/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isCreatingDraft ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          {isCreatingDraft ? "Creating Draft..." : "Add Property"}
        </button>
      </div>

      {/* Summary Cards (zero gradients) */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            Total Listed
          </p>
          <p className="mt-1 text-2xl font-bold text-[#0B1648]">{total}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Ongoing (Page)
          </p>
          <p className="mt-1 text-2xl font-bold text-[#0B1648]">
            {counts.ongoing}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Ready (Page)
          </p>
          <p className="mt-1 text-2xl font-bold text-emerald-700">
            {counts.ready}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Drafts (Page)
          </p>
          <p className="mt-1 text-2xl font-bold text-amber-700">
            {counts.drafts}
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

      {/* Publication Filter Tabs (All / Published / Drafts) */}
      <div className="flex items-center gap-1.5 border-b border-slate-200">
        {PUBLICATION_TABS.map((tab) => {
          const isActive = publicationTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setPublicationTab(tab.id);
                setPage(1);
                void fetchProperties({ page: 1, publicationTab: tab.id });
              }}
              className={`border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
                isActive
                  ? "border-[#0B1648] text-[#0B1648]"
                  : "border-transparent text-slate-500 hover:text-[#0B1648]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Data Table */}
      <DataTable
        data={visibleProperties}
        columns={columns}
        getRowKey={(row) => row.id || row.slug}
        isLoading={isLoading}
        tableClassName="table-fixed"
        theadRowClassName="border-y border-slate-200 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500"
        thClassName="py-3 px-4"
        tbodyClassName="divide-y divide-slate-200/70"
        rowClassName="transition-colors hover:bg-slate-50/70"
        tdClassName="py-3 px-4"
        searchValue={searchTerm}
        onSearchChange={(val) => {
          setSearchTerm(val);
          setPage(1);
          void fetchProperties({ page: 1, searchTerm: val });
        }}
        searchPlaceholder="Search properties by title, slug, location..."
        filters={
          <div className="flex flex-wrap items-center gap-2">
            <FormSelect
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => {
                const val = e.target.value as PropertyCategory | "";
                setCategoryFilter(val);
                setPage(1);
                void fetchProperties({ page: 1, category: val });
              }}
              options={CATEGORY_FILTER_OPTIONS}
              className="w-36"
            />
            <FormSelect
              aria-label="Filter by stage"
              value={statusFilter}
              onChange={(e) => {
                const val = e.target.value as PropertyStatus | "";
                setStatusFilter(val);
                setPage(1);
                void fetchProperties({ page: 1, status: val });
              }}
              options={STATUS_FILTER_OPTIONS}
              className="w-36"
            />
            <FormSelect
              aria-label="Filter by featured"
              value={featuredFilter}
              onChange={(e) => {
                const val = e.target.value as "" | "true" | "false";
                setFeaturedFilter(val);
                setPage(1);
                void fetchProperties({ page: 1, featured: val });
              }}
              options={FEATURED_FILTER_OPTIONS}
              className="w-36"
            />
          </div>
        }
        page={page}
        limit={limit}
        total={total}
        onPageChange={(nextPage) => {
          setPage(nextPage);
          void fetchProperties({ page: nextPage });
        }}
        emptyTitle="No properties found"
        emptyDescription="Add your first real estate project or adjust your search and filter criteria."
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Property"
        description={
          deleteTarget
            ? `Are you sure you want to permanently delete "${deleteTarget.titleEn || "Untitled Draft"}"? This will also remove all linked gallery images, floor plans, specifications, and landmarks.`
            : ""
        }
        confirmLabel="Delete Property"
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
