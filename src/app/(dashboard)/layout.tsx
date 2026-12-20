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
          <div className="flex min-h-screen items-center justify-center bg-slate-50 text-[13.5px] text-slate-500 dark:bg-slate-950">
            Loading workspace...
          </div>
        }
      >
        <AuthenticatedDashboard>{children}</AuthenticatedDashboard>
      </Suspense>
    </div>
  );
}
