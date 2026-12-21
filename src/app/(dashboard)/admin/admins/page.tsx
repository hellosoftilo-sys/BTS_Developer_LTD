import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { UserManagementTable } from "../../../../components/module/core/users/UserManagementTable";
import { AdminTabsLayout } from "../../../../components/shared/AdminTabsLayout";
import { DashboardPageSkeleton } from "../../../../components/shared/DashboardPageSkeleton";
import { SIGNIN_ROUTE } from "../../../../lib/auth-utils";
import { getSessionUser } from "../../../../services/core/auth.service";
import { getUsersList } from "../../../../services/core/user.service";
import { IUserRole } from "../../../../types/user";

async function AdminManageAdminsContent() {
  const user = await getSessionUser();
  if (!user) {
    redirect(SIGNIN_ROUTE);
  }

  const adminsRes = await getUsersList({
    page: 1,
    limit: 10,
    role: IUserRole.ADMIN,
  });
  const initialAdmins =
    adminsRes.success && Array.isArray(adminsRes.data) ? adminsRes.data : [];
  const initialTotal = adminsRes.meta?.total ?? initialAdmins.length;

  return (
    <UserManagementTable
      currentUserId={user.id}
      currentUserRole={user.role}
      initialUsers={initialAdmins}
      initialTotal={initialTotal}
    />
  );
}

export default function AdminManageAdminsPage() {
  return (
    <AdminTabsLayout hub="users">
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Manage Admins
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Review administrator accounts, adjust privileges, or invite new
            administrators.
          </p>
        </div>

        <Suspense fallback={<DashboardPageSkeleton showHeader={false} />}>
          <AdminManageAdminsContent />
        </Suspense>
      </div>
    </AdminTabsLayout>
  );
}
