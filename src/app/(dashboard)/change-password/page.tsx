import React from "react";
import { redirect } from "next/navigation";
import { ChangePasswordForm } from "../../../components/module/core/profile/ChangePasswordForm";
import { SIGNIN_ROUTE, mustForcePasswordChange } from "../../../lib/auth-utils";
import { getSessionUser } from "../../../services/core/auth.service";

export default async function ChangePasswordPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect(SIGNIN_ROUTE);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
          Security & Password
        </h1>
        <p className="mt-1 text-[13.5px] leading-relaxed text-slate-500 dark:text-slate-400">
          Keep your account secure by using a unique password.
        </p>
      </div>

      <ChangePasswordForm
        userRole={user.role}
        isForcedChange={mustForcePasswordChange(user)}
      />
    </div>
  );
}
