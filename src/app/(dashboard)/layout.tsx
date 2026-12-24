import React, { Suspense } from "react";
import { Hind_Siliguri, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { redirect } from "next/navigation";
import { DashboardShell } from "../../components/shared/DashboardShell";
import { PermissionProvider } from "../../components/shared/PermissionProvider";
import { SIGNIN_ROUTE } from "../../lib/auth-utils";
import { getSessionUser } from "../../services/core/auth.service";
import { getMyPermissions } from "../../services/core/rbac.service";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-dashboard-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-dashboard-bn",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-dashboard-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dashboardFontClasses = `${plusJakartaSans.variable} ${hindSiliguri.variable} ${jetbrainsMono.variable} dashboard-shell`;

async function AuthenticatedDashboard({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) {
    redirect(SIGNIN_ROUTE);
  }

  const permissionsRes = await getMyPermissions();
  const initialPermissions =
    permissionsRes.success && permissionsRes.data
      ? permissionsRes.data.effectivePermissions ?? []
      : [];
  const initialIsSuperAdmin =
    permissionsRes.success && permissionsRes.data
      ? Boolean(permissionsRes.data.isSuperAdmin)
      : false;

  return (
    <PermissionProvider
      user={user}
      initialPermissions={initialPermissions}
      initialIsSuperAdmin={initialIsSuperAdmin}
    >
      <DashboardShell user={user}>{children}</DashboardShell>
    </PermissionProvider>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={dashboardFontClasses}>
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="flex min-h-screen animate-pulse bg-slate-50 dark:bg-slate-950"
          >
            <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-5 lg:block dark:border-slate-800 dark:bg-slate-900">
              <div className="h-8 w-36 rounded-lg bg-slate-200 dark:bg-slate-800" />
              <div className="mt-8 space-y-3">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <div
                    key={idx}
                    className="h-9 rounded-lg bg-slate-100 dark:bg-slate-800/70"
                  />
                ))}
              </div>
            </aside>
            <div className="flex-1">
              <div className="h-16 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
              <div className="p-6 space-y-6">
                <div className="h-7 w-48 rounded-md bg-slate-200 dark:bg-slate-800" />
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {[0, 1, 2, 3].map((idx) => (
                    <div
                      key={idx}
                      className="h-24 rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                    />
                  ))}
                </div>
                <div className="h-72 rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
              </div>
            </div>
          </div>
        }
      >
        <AuthenticatedDashboard>{children}</AuthenticatedDashboard>
      </Suspense>
    </div>
  );
}
