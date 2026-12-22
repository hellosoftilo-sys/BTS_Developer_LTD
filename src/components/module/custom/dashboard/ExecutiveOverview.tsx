import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Hammer,
  Inbox,
  MessageSquare,
  Pencil,
  Phone,
} from "lucide-react";
import type { IInquiry, ISiteVisit } from "../../../../types/leads.types";
import type {
  IProperty,
  PropertyStatus,
} from "../../../../types/property.types";
import { resolvePublicationStatus } from "../properties/propertyFormUtils";

export interface ExecutiveKpiData {
  totalProperties: number;
  publishedProperties: number;
  draftProperties: number;
  totalLeads: number;
  newUnreadLeads: number;
  totalApplications: number;
  openRoles: number;
  ongoingProjects: number;
  readyProjects: number;
  upcomingProjects: number;
}

export type RecentLeadItem =
  | {
      kind: "inquiry";
      id: string;
      name: string;
      phone: string;
      subject: string;
      status: IInquiry["status"];
      createdAt: string;
    }
  | {
      kind: "visit";
      id: string;
      name: string;
      phone: string;
      subject: string;
      status: ISiteVisit["status"];
      createdAt: string;
    };

export interface ExecutiveOverviewProps {
  kpis: ExecutiveKpiData;
  recentLeads: RecentLeadItem[];
  recentProperties: IProperty[];
}

const STAGE_LABEL: Record<PropertyStatus, string> = {
  ongoing: "Ongoing",
  ready: "Ready",
  upcoming: "Upcoming",
};

const STAGE_BADGE: Record<PropertyStatus, string> = {
  ongoing: "bg-blue-50 text-[#0B1648] ring-[#0B1648]/15",
  ready: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  upcoming: "bg-amber-50 text-amber-800 ring-amber-600/20",
};

function formatRelativeTime(dateInput?: string | null): string {
  if (!dateInput) return "Just now";
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return "Just now";

  const diffMs = Date.now() - date.getTime();
  if (diffMs < 60_000) return "Just now";

  const diffMinutes = Math.floor(diffMs / 60_000);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function getLeadStatusBadge(item: RecentLeadItem): {
  label: string;
  className: string;
} {
  if (item.kind === "inquiry") {
    switch (item.status) {
      case "new":
        return {
          label: "New",
          className: "bg-red-50 text-[#C81E2B] ring-[#C81E2B]/20",
        };
      case "contacted":
        return {
          label: "Contacted",
          className: "bg-blue-50 text-[#0B1648] ring-[#0B1648]/15",
        };
      case "qualified":
        return {
          label: "Qualified",
          className: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
        };
      case "closed":
      default:
        return {
          label: "Closed",
          className: "bg-slate-100 text-slate-600 ring-slate-300",
        };
    }
  }

  switch (item.status) {
    case "pending":
      return {
        label: "New",
        className: "bg-red-50 text-[#C81E2B] ring-[#C81E2B]/20",
      };
    case "confirmed":
      return {
        label: "Scheduled",
        className: "bg-blue-50 text-[#0B1648] ring-[#0B1648]/15",
      };
    case "completed":
      return {
        label: "Completed",
        className: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
      };
    case "cancelled":
    default:
      return {
        label: "Cancelled",
        className: "bg-slate-100 text-slate-600 ring-slate-300",
      };
  }
}

export function ExecutiveOverviewSkeleton() {
  return (
    <div aria-hidden="true" className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
          >
            <div className="flex items-center justify-between">
              <div className="h-4 w-28 rounded bg-slate-200" />
              <div className="h-9 w-9 rounded-lg bg-slate-100" />
            </div>
            <div className="mt-3.5 flex items-baseline justify-between gap-2">
              <div className="h-7 w-14 rounded bg-slate-200" />
              <div className="h-3.5 w-24 rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-5">
        <div className="animate-pulse rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] lg:col-span-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div className="h-4 w-44 rounded bg-slate-200" />
            <div className="h-3.5 w-16 rounded bg-slate-100" />
          </div>
          <div className="mt-3 space-y-3">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-3 py-2"
              >
                <div className="space-y-1.5">
                  <div className="h-4 w-36 rounded bg-slate-200" />
                  <div className="h-3 w-48 rounded bg-slate-100" />
                </div>
                <div className="h-5 w-16 rounded-full bg-slate-100" />
              </div>
            ))}
          </div>
        </div>

        <div className="animate-pulse rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div className="h-4 w-40 rounded bg-slate-200" />
            <div className="h-3.5 w-24 rounded bg-slate-100" />
          </div>
          <div className="mt-3 space-y-3">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-3 py-2"
              >
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-lg bg-slate-200" />
                  <div className="space-y-1.5">
                    <div className="h-4 w-32 rounded bg-slate-200" />
                    <div className="h-3.5 w-24 rounded bg-slate-100" />
                  </div>
                </div>
                <div className="h-8 w-8 rounded-lg bg-slate-100" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExecutiveOverview({
  kpis,
  recentLeads,
  recentProperties,
}: ExecutiveOverviewProps) {
  const kpiCards = [
    {
      id: "total-properties",
      label: "Total Properties",
      value: kpis.totalProperties,
      subLabel: `${kpis.publishedProperties} Published · ${kpis.draftProperties} Drafts`,
      subHighlight: false,
      href: "/admin/properties",
      icon: Building2,
    },
    {
      id: "leads-visits",
      label: "Leads & Site Visits",
      value: kpis.totalLeads,
      subLabel: `${kpis.newUnreadLeads} New / Unread`,
      subHighlight: kpis.newUnreadLeads > 0,
      href: "/admin/leads",
      icon: MessageSquare,
    },
    {
      id: "job-applications",
      label: "Job Applications",
      value: kpis.totalApplications,
      subLabel: `${kpis.openRoles} Open Roles`,
      subHighlight: false,
      href: "/admin/careers",
      icon: Briefcase,
    },
    {
      id: "ongoing-projects",
      label: "Ongoing Projects",
      value: kpis.ongoingProjects,
      subLabel: `${kpis.readyProjects} Ready · ${kpis.upcomingProjects} Upcoming`,
      subHighlight: false,
      href: "/admin/properties",
      icon: Hammer,
    },
  ];

  return (
    <div className="space-y-6">
      {/* 4-Column Real Estate KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.id}
              href={card.href}
              className="group rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#0B1648]/30"
            >
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-medium text-slate-500 transition-colors group-hover:text-[#0B1648]">
                  {card.label}
                </p>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1648]/[0.06] text-[#0B1648] transition-colors group-hover:bg-[#0B1648] group-hover:text-white">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-2">
                <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-[#0B1648]">
                  {card.value}
                </p>
                <span
                  className={`text-[11.5px] font-medium tabular-nums ${
                    card.subHighlight ? "text-[#C81E2B]" : "text-slate-500"
                  }`}
                >
                  {card.subLabel}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Actionable 2-Column Workspace (60% / 40%) */}
      <div className="grid gap-5 lg:grid-cols-5">
        {/* Left Column (60%): Recent Leads & Site Visits */}
        <section className="flex flex-col rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] lg:col-span-3">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-[15px] font-semibold tracking-tight text-[#0B1648]">
                Recent Leads & Site Visits
              </h2>
              <p className="mt-0.5 text-[12px] text-slate-500">
                Latest client inquiries and scheduled property visits
              </p>
            </div>
            <Link
              href="/admin/leads"
              className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#0B1648] transition-colors hover:text-[#C81E2B]"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {recentLeads.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-5 py-12 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <Inbox className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 text-[13.5px] font-medium text-slate-700">
                No inquiries or site visits yet
              </p>
              <p className="mt-1 max-w-xs text-[12.5px] text-slate-500">
                New client inquiries and site visit bookings from the public
                website will appear here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentLeads.map((item) => {
                const badge = getLeadStatusBadge(item);
                return (
                  <li
                    key={`${item.kind}-${item.id}`}
                    className="flex flex-col justify-between gap-2.5 px-5 py-3.5 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate text-[13.5px] font-semibold text-slate-900">
                          {item.name}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[12px] text-slate-500 tabular-nums">
                          <Phone
                            className="h-3 w-3 text-slate-400"
                            aria-hidden="true"
                          />
                          {item.phone}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-[12.5px] text-slate-600">
                        {item.subject}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 self-start sm:self-center">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ring-inset ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                      <span className="w-16 text-right text-[11.5px] text-slate-400 tabular-nums">
                        {formatRelativeTime(item.createdAt)}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Right Column (40%): Recent Properties & Quick Status */}
        <section className="flex flex-col rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-[15px] font-semibold tracking-tight text-[#0B1648]">
                Recent Properties
              </h2>
              <p className="mt-0.5 text-[12px] text-slate-500">
                Quick status &amp; editorial access
              </p>
            </div>
            <Link
              href="/admin/properties"
              className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#0B1648] transition-colors hover:text-[#C81E2B]"
            >
              <span>Manage Properties</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {recentProperties.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-5 py-12 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 text-[13.5px] font-medium text-slate-700">
                No properties added yet
              </p>
              <p className="mt-1 max-w-xs text-[12.5px] text-slate-500">
                Click &ldquo;+ Add Property&rdquo; above to create your first
                project listing.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentProperties.map((property) => {
                const pubStatus = resolvePublicationStatus(property);
                const stage = property.status || "ongoing";
                const targetId = property.id || property.slug;

                return (
                  <li
                    key={property.id}
                    className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-slate-50/70"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-slate-200/80 bg-slate-100">
                        {property.image ? (
                          <img
                            src={property.image}
                            alt={property.titleEn || "Property thumbnail"}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-slate-400">
                            <Building2
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] font-semibold text-slate-900">
                          {property.titleEn || "Untitled Property"}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10.5px] font-medium ring-1 ring-inset ${
                              STAGE_BADGE[stage] ??
                              "bg-slate-100 text-slate-700 ring-slate-300"
                            }`}
                          >
                            {STAGE_LABEL[stage] ?? stage}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10.5px] font-medium ring-1 ring-inset ${
                              pubStatus === "PUBLISHED"
                                ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                                : "bg-amber-50 text-amber-800 ring-amber-600/20"
                            }`}
                          >
                            {pubStatus === "PUBLISHED" ? "Published" : "Draft"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {targetId && (
                      <Link
                        href={`/dashboard/properties/${encodeURIComponent(targetId)}/edit`}
                        title="Edit Property"
                        aria-label={`Edit ${property.titleEn || "property"}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B1648] transition-colors hover:border-[#0B1648]/30 hover:bg-slate-50"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
