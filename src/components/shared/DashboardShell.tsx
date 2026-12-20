"use client";

import React, { useState } from "react";
import type { IAuthUser } from "../../types/user";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

export interface DashboardShellProps {
  user: IAuthUser;
  children: React.ReactNode;
}

export function DashboardShell({ user, children }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-700 antialiased dark:bg-slate-950 dark:text-slate-200">
      <Sidebar
        user={user}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Navbar user={user} onOpenSidebar={() => setSidebarOpen(true)} />
        <main className="scrollbar-thin flex-1 overflow-y-auto p-5 sm:p-6 lg:p-7">
          {children}
        </main>
      </div>
    </div>
  );
}
