"use client";

import React, { useState } from "react";
import { FileCode2, ServerCog } from "lucide-react";
import type {
  IEmailTemplate,
  IMailConfig,
} from "../../../../types/notification.types";
import { EmailTemplatesManager } from "./EmailTemplatesManager";
import { MailConfigForm } from "./MailConfigForm";

export interface NotificationsAdminTabsProps {
  initialConfig: IMailConfig | null;
  initialTemplates: IEmailTemplate[];
}

type AdminTab = "smtp" | "templates";

export function NotificationsAdminTabs({
  initialConfig,
  initialTemplates,
}: NotificationsAdminTabsProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>("smtp");

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Notifications and Email configuration"
        className="inline-flex rounded-xl border border-slate-200/80 bg-white p-1 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "smtp"}
          onClick={() => setActiveTab("smtp")}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-[13.5px] font-medium transition-colors ${
            activeTab === "smtp"
              ? "bg-[#0B1648] text-white shadow-xs dark:bg-[var(--color-primary)]"
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          }`}
        >
          <ServerCog className="h-4 w-4" />
          SMTP &amp; Delivery Settings
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "templates"}
          onClick={() => setActiveTab("templates")}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-[13.5px] font-medium transition-colors ${
            activeTab === "templates"
              ? "bg-[#0B1648] text-white shadow-xs dark:bg-[var(--color-primary)]"
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          }`}
        >
          <FileCode2 className="h-4 w-4" />
          Event Templates &amp; Routing
        </button>
      </div>

      {activeTab === "smtp" ? (
        <MailConfigForm initialConfig={initialConfig} />
      ) : (
        <EmailTemplatesManager initialTemplates={initialTemplates} />
      )}
    </div>
  );
}
