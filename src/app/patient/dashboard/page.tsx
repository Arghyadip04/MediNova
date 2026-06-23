import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatCard from "@/components/dashboard/StatCard";
import UpcomingAppointments from "@/components/dashboard/UpcomingAppointments";
import Link from "next/link";

import {
  CalendarDays,
  Stethoscope,
  FileText,
  Pill,
} from "lucide-react";

export default function PatientDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Hero Banner */}

        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 p-8 text-white shadow-2xl">

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

            <div>

              <p className="text-lg text-emerald-100">
                Welcome Back 👋
              </p>

              <h1 className="mt-2 text-5xl font-black tracking-tight">
                Patient Dashboard
              </h1>

              <p className="mt-4 max-w-2xl text-lg text-emerald-100">
                Track appointments, prescriptions, medical reports,
                health records and connect with your doctors from one
                beautiful dashboard.
              </p>

            </div>

            <div className="rounded-3xl bg-white/10 px-8 py-6 backdrop-blur-md">

              <p className="text-emerald-100">
                Health Score
              </p>

              <h2 className="mt-2 text-5xl font-black">
                96%
              </h2>

              <p className="mt-2 text-sm text-emerald-100">
                Excellent
              </p>

            </div>

          </div>

        </div>
        {/* Statistics Cards */}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Appointments"
            value="08"
            subtitle="Upcoming Appointments"
            icon={CalendarDays}
          />

          <StatCard
            title="Doctors"
            value="25"
            subtitle="Available Specialists"
            icon={Stethoscope}
          />

          <StatCard
            title="Medical Reports"
            value="18"
            subtitle="Reports Uploaded"
            icon={FileText}
          />

          <StatCard
            title="Prescriptions"
            value="12"
            subtitle="Active Medicines"
            icon={Pill}
          />

        </div>

        {/* Dashboard Content */}

        <div className="grid gap-8 lg:grid-cols-3">

          {/* Left Side */}

          <div className="lg:col-span-2">

            <UpcomingAppointments />

          </div>

          {/* Right Side */}

          <div className="space-y-6">
                        {/* Health Summary */}

            <div className="rounded-3xl bg-gradient-to-br from-white via-emerald-50 to-cyan-50 p-8 shadow-xl">

              <h2 className="mb-6 text-2xl font-bold text-slate-800">
                ❤️ Health Summary
              </h2>

              <div className="space-y-5">

                <div className="flex items-center justify-between">

                  <p className="text-slate-500">
                    Blood Pressure
                  </p>

                  <h3 className="text-2xl font-black text-slate-800">
                    120 / 80
                  </h3>

                </div>

                <div className="flex items-center justify-between">

                  <p className="text-slate-500">
                    Heart Rate
                  </p>

                  <h3 className="text-2xl font-black text-slate-800">
                    74 BPM
                  </h3>

                </div>

                <div className="flex items-center justify-between">

                  <p className="text-slate-500">
                    BMI
                  </p>

                  <h3 className="text-2xl font-black text-slate-800">
                    22.1
                  </h3>

                </div>

                <div className="flex items-center justify-between">

                  <p className="text-slate-500">
                    Blood Group
                  </p>

                  <h3 className="text-2xl font-black text-slate-800">
                    O+
                  </h3>

                </div>

              </div>

            </div>

            {/* AI Health Assistant */}

            <div className="rounded-3xl bg-gradient-to-br from-indigo-600 via-blue-700 to-cyan-700 p-8 text-white shadow-2xl">

              <h2 className="text-2xl font-bold">
                🤖 AI Health Assistant
              </h2>

              <p className="mt-4 leading-7 text-blue-100">
                Ask AI about your symptoms, medicines, prescriptions,
                medical reports and receive easy-to-understand explanations.
              </p>

              <Link
  href="/patient/ai"
  className="mt-8 block w-full rounded-2xl bg-white py-4 text-center text-lg font-bold text-indigo-700 transition-all duration-300 hover:scale-105 hover:shadow-xl"
>
  🚀 Launch AI Assistant
</Link>

            </div>
                      </div>

        </div>

      </div>

    </DashboardLayout>
  );
}