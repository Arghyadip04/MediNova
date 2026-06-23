"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function AdminSettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white shadow-2xl">
          <h1 className="text-4xl font-extrabold">
            ⚙️ Settings
          </h1>

          <p className="mt-3 text-lg text-blue-100">
            Manage your account and application settings.
          </p>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-xl">

          <h2 className="text-2xl font-bold text-slate-800">
            General Settings
          </h2>

          <p className="mt-3 text-slate-600">
            This page is under development.
          </p>

        </div>

      </div>
    </DashboardLayout>
  );
}