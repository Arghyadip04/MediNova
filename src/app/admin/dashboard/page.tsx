"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import FadeIn from "@/components/animations/FadeIn";
import CountUp from "react-countup";
import DashboardCharts from "@/components/charts/DashboardCharts";

import {
  Users,
  UserRound,
  CalendarDays,
  Activity,
} from "lucide-react";

interface DashboardData {
  totalDoctors: number;
  totalPatients: number;
  totalAppointments: number;
  pendingAppointments: number;
  confirmedAppointments: number;
  rejectedAppointments: number;
}

export default function AdminDashboard() {
  const [dashboard, setDashboard] =
    useState<DashboardData>({
      totalDoctors: 0,
      totalPatients: 0,
      totalAppointments: 0,
      pendingAppointments: 0,
      confirmedAppointments: 0,
      rejectedAppointments: 0,
    });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await fetch("/api/admin/dashboard");
      const data = await response.json();

      if (data.success) {
        setDashboard(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">

        <FadeIn>
  <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#0b1220] p-10 shadow-[0_20px_80px_rgba(0,0,0,.45)]">

    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />

    <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />

    <div className="relative z-10">

      <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
        Admin Control Center
      </span>

      <h1 className="mt-6 text-5xl font-black text-white">
        Welcome Back 👋
      </h1>

      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
        Monitor doctors, patients, appointments and hospital activity
        from one intelligent dashboard.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">

        <a
          href="/admin/add-doctor"
          className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-4 font-bold text-white transition hover:scale-105"
        >
          ➕ Add Doctor
        </a>

        <a
          href="/admin/manage-appointments"
          className="rounded-2xl border border-white/10 bg-white/5 px-7 py-4 font-bold text-white backdrop-blur-xl transition hover:bg-white/10"
        >
          📅 Appointments
        </a>

      </div>

    </div>

  </div>
</FadeIn>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          <FadeIn delay={0.1}>
            <div className="group rounded-3xl border border-blue-200 bg-gradient-to-br from-white to-blue-50 p-6 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(59,130,246,0.35)]">

              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 transition-all duration-500 group-hover:scale-110 group-hover:bg-blue-600">
  <Users
    size={32}
    className="text-blue-600 transition-all duration-500 group-hover:text-white"
  />
</div>

              <h2 className="text-5xl font-extrabold text-slate-800">
                <CountUp end={dashboard.totalDoctors} duration={2} />
              </h2>

              <p className="text-slate-500">
                Doctors
              </p>

            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

              <UserRound className="mb-4 text-green-600" size={32} />

              <h2 className="text-4xl font-bold">
                <CountUp end={dashboard.totalPatients} duration={2} />
              </h2>

              <p className="mt-2 font-medium text-slate-500">
                Patients
              </p>

            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

              <CalendarDays
                className="mb-4 text-purple-600"
                size={32}
              />

              <h2 className="text-4xl font-bold">
                <CountUp end={dashboard.totalAppointments} duration={2} />
              </h2>

              <p className="text-slate-500">
                Appointments
              </p>

            </div>
          </FadeIn>
                    <FadeIn delay={0.4}>
            <div className="rounded-3xl border border-yellow-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

              <Activity className="mb-4 text-yellow-500" size={32} />

              <h2 className="text-4xl font-bold">
                <CountUp end={dashboard.pendingAppointments} duration={2} />
              </h2>

              <p className="text-slate-500">
                Pending
              </p>

            </div>
          </FadeIn>

          <FadeIn delay={0.5}>
            <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

              <Activity className="mb-4 text-green-600" size={32} />

              <h2 className="text-4xl font-bold">
                <CountUp end={dashboard.confirmedAppointments} duration={2} />
              </h2>

              <p className="text-slate-500">
                Confirmed
              </p>

            </div>
          </FadeIn>

          <FadeIn delay={0.6}>
            <div className="rounded-3xl border border-red-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

              <Activity className="mb-4 text-red-600" size={32} />

              <h2 className="text-4xl font-bold">
                <CountUp end={dashboard.rejectedAppointments} duration={2} />
              </h2>

              <p className="text-slate-500">
                Rejected
              </p>

            </div>
          </FadeIn>

        </div>

        <FadeIn delay={0.7}>
          <div className="rounded-3xl bg-white p-8 shadow-xl">

            <h2 className="mb-6 text-2xl font-bold text-slate-800">
              ⚡ Quick Actions
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

              <a
                href="/admin/add-doctor"
                className="rounded-2xl border border-blue-100 bg-blue-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="text-4xl">➕</div>

                <h3 className="mt-4 text-lg font-bold">
                  Add Doctor
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  Register a new doctor.
                </p>
              </a>

              <a
                href="/admin/manage-doctors"
                className="rounded-2xl border border-green-100 bg-green-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="text-4xl">👨‍⚕️</div>

                <h3 className="mt-4 text-lg font-bold">
                  Manage Doctors
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  View, edit or remove doctors.
                </p>
              </a>

              <a
                href="/admin/manage-patients"
                className="rounded-2xl border border-purple-100 bg-purple-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="text-4xl">👥</div>

                <h3 className="mt-4 text-lg font-bold">
                  Patients
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  View registered patients.
                </p>
              </a>

              <a
                href="/admin/manage-appointments"
                className="rounded-2xl border border-orange-100 bg-orange-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="text-4xl">📅</div>

                <h3 className="mt-4 text-lg font-bold">
                  Appointments
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  Manage all appointments.
                </p>
              </a>

            </div>

          </div>
        </FadeIn>
        <FadeIn delay={0.8}>
  <DashboardCharts />
</FadeIn>

      </div>
    </DashboardLayout>
  );
}