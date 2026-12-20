"use client";

import React, { useCallback, useMemo, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Box,
  Briefcase,
  Building2,
  ChevronDown,
  CircleDot,
  Globe,
  HardDrive,
  Inbox,
  KeyRound,
  Landmark,
  LayoutDashboard,
  Mail,
  Server,
  Settings,
  Shield,
  ShieldCheck,
  User,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { getNavItemsByRole } from "../../config/navigation.config";
import { siteConfig } from "../../config/site.config";
import type { INavItems } from "../../types/NavItem";
import type { IAuthUser } from "../../types/user";
import { usePermission } from "./PermissionProvider";

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  User,
  KeyRound,
  Globe,
  Users,
  Shield,
  ShieldCheck,
  Settings,
  Activity,
  Box,
  Briefcase,
  Building2,
  HardDrive,
  Inbox,
  Landmark,
  Mail,
  Server,
};

const SIDEBAR_STORAGE_KEY = `${siteConfig.appSlug}_sidebar_sections`;
const SIDEBAR_STORAGE_EVENT = "sidebar-sections-change";
const EMPTY_SECTIONS: Record<string, boolean> = {};

let cachedRaw: string | null = null;
let cachedParsed: Record<string, boolean> = EMPTY_SECTIONS;

function getSectionsSnapshot(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(SIDEBAR_STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as Record<string, boolean>) : EMPTY_SECTIONS;
    return cachedParsed;
  } catch {
    return EMPTY_SECTIONS;
  }
}

function getServerSectionsSnapshot(): Record<string, boolean> {
  return EMPTY_SECTIONS;
}

function subscribeSections(callback: () => void): () => void {
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(SIDEBAR_STORAGE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(SIDEBAR_STORAGE_EVENT, handler);
  };
}

export interface SidebarProps {
  user: IAuthUser;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ user, isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { hasPermission } = usePermission();
  const sections = useMemo(() => {
    return getNavItemsByRole(user.role)
      .map((section) => ({
        ...section,
        items: section.items.filter(
          (item) => !item.permission || hasPermission(item.permission)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [user.role, hasPermission]);

  const isActiveItem = useCallback(
    (item: INavItems): boolean => {
      if (item.matchPaths?.length) {
        return item.matchPaths.some(
          (p) => pathname === p || pathname.startsWith(`${p}/`)
        );
      }
      if (item.href === "/") return pathname === "/";
      return pathname === item.href || pathname.startsWith(`${item.href}/`);
    },
    [pathname]
  );

  const openSections = useSyncExternalStore(
    subscribeSections,
    getSectionsSnapshot,
    getServerSectionsSnapshot
  );

  const toggleSection = (title: string, currentOpen: boolean) => {
    const next = { ...openSections, [title]: !currentOpen };
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(SIDEBAR_STORAGE_EVENT));
    } catch {
      // Ignore storage quota / private mode errors
    }
  };

  const navContent = (
    <div className="flex h-full flex-col bg-white dark:bg-slate-950">
      {/* Brand Header */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200/80 px-5 dark:border-slate-800">
        <Link
          href="/"
          onClick={onClose}
          className="flex items-center gap-2.5 font-semibold tracking-tight text-slate-900 dark:text-white"
        >
          {siteConfig.logoUrl ? (
            <Image
              src={siteConfig.logoUrl}
              alt={siteConfig.appName}
              width={34}
              height={34}
              unoptimized
              className="h-8.5 w-8.5 shrink-0 rounded-lg bg-white object-contain p-0.5 shadow-xs ring-1 ring-slate-200 dark:ring-slate-700"
            />
          ) : (
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-white shadow-xs"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              {siteConfig.appName.slice(0, 2).toUpperCase()}
            </span>
          )}
          <span className="truncate text-[15px] font-semibold tracking-tight text-slate-900 dark:text-white">
            {siteConfig.appName}
          </span>
        </Link>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Sections */}
      <nav
        aria-label="Dashboard navigation"
        className="scrollbar-thin flex-1 space-y-4 overflow-y-auto px-3 py-4"
      >
        {sections.map((section) => {
          const autoExpand =
            section.title === "Administration" && pathname.startsWith("/admin");
          const isSectionOpen = section.collapsible
            ? autoExpand || (openSections[section.title] ?? section.defaultOpen ?? true)
            : true;

          return (
            <div key={section.title}>
              {section.collapsible ? (
                <button
                  type="button"
                  onClick={() => toggleSection(section.title, isSectionOpen)}
                  aria-expanded={isSectionOpen}
                  className="mb-1.5 flex w-full items-center justify-between rounded-md px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400 transition-colors hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
                >
                  <span>{section.title}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isSectionOpen ? "rotate-0" : "-rotate-90"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              ) : (
                <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400 dark:text-slate-500">
                  {section.title}
                </p>
              )}

              <div
                className={`grid transition-all duration-200 ease-in-out ${
                  isSectionOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <ul className="space-y-1 overflow-hidden">
                  {section.items.map((item) => {
                    const Icon = ICON_MAP[item.icon] ?? CircleDot;
                    const active = isActiveItem(item);

                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          aria-current={active ? "page" : undefined}
                          className={`group flex items-center justify-between rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${
                            active
                              ? "bg-[#0B1648]/[0.06] text-[#0B1648] dark:bg-[var(--color-primary)]/15 dark:text-slate-100"
                              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100"
                          }`}
                        >
                          <span className="flex items-center gap-3 truncate">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                active
                                  ? "text-[#0B1648] dark:text-slate-100"
                                  : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                              }`}
                              aria-hidden="true"
                            />
                            <span className="truncate">{item.title}</span>
                          </span>

                          {item.badge !== undefined && (
                            <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-[11.5px] font-medium tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </nav>

      {/* Footer Role Badge */}
      <div className="shrink-0 border-t border-slate-200/80 px-4 pt-3 pb-4 text-[12.5px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-medium text-slate-700 dark:text-slate-300">
            {user.name || user.email}
          </span>
          <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {user.role.replace("_", " ")}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Static Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] lg:flex dark:border-slate-800">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-50 flex h-full w-72 max-w-[85vw] flex-col border-r border-slate-200/80 shadow-xl dark:border-slate-800">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
