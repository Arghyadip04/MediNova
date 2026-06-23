import DoctorDashboardLayout from "@/components/dashboard/DoctorDashboardLayout";
import {
  CalendarDays,
  Users,
  CircleCheckBig,
  Clock,
} from "lucide-react";

export default function DoctorDashboard() {
  return (
    <DoctorDashboardLayout>
      <div className="space-y-8">

        {/* Hero Section */}

        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 p-8 text-white shadow-2xl">

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

            <div>

              <p className="text-cyan-100 text-lg">
                Welcome Back 👋
              </p>

              <h1 className="mt-2 text-5xl font-black tracking-tight">
                Doctor Dashboard
              </h1>

              <p className="mt-4 max-w-2xl text-cyan-100">
                Manage appointments, patients, prescriptions and monitor your
                daily hospital activities from one beautiful dashboard.
              </p>

            </div>

            <div className="rounded-3xl bg-white/10 px-8 py-6 backdrop-blur-md">

              <p className="text-cyan-100">
                Today's Date
              </p>

              <h2 className="mt-2 text-3xl font-bold">
                22 June 2026
              </h2>

            </div>

          </div>

        </div>

        {/* Statistics */}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          <div className="group rounded-3xl bg-gradient-to-br from-white via-cyan-50 to-blue-100 p-7 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

            <CalendarDays
              className="mb-5 text-blue-600"
              size={34}
            />

            <h2 className="text-5xl font-black text-slate-800">
              12
            </h2>

            <p className="mt-2 text-slate-500">
              Today's Appointments
            </p>

          </div>

          <div className="group rounded-3xl bg-gradient-to-br from-white via-green-50 to-green-100 p-7 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

            <Users
              className="mb-5 text-green-600"
              size={34}
            />

            <h2 className="text-5xl font-black text-slate-800">
              185
            </h2>

            <p className="mt-2 text-slate-500">
              Total Patients
            </p>

          </div>

          <div className="group rounded-3xl bg-gradient-to-br from-white via-purple-50 to-purple-100 p-7 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

            <CircleCheckBig
              className="mb-5 text-purple-600"
              size={34}
            />

            <h2 className="text-5xl font-black text-slate-800">
              148
            </h2>

            <p className="mt-2 text-slate-500">
              Completed Visits
            </p>

          </div>

          <div className="group rounded-3xl bg-gradient-to-br from-white via-orange-50 to-orange-100 p-7 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

            <Clock
              className="mb-5 text-orange-600"
              size={34}
            />

            <h2 className="text-5xl font-black text-slate-800">
              03
            </h2>

            <p className="mt-2 text-slate-500">
              Pending Appointments
            </p>

          </div>

        </div>

                {/* Main Content */}

        <div className="grid gap-8 lg:grid-cols-3">

          {/* Today's Appointments */}

          <div className="lg:col-span-2 rounded-3xl bg-white p-8 shadow-xl">

            <div className="mb-6 flex items-center justify-between">

              <h2 className="text-2xl font-bold text-slate-800">
                📅 Today's Appointments
              </h2>

              <button className="rounded-xl bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700">
                View All
              </button>

            </div>

            <div className="space-y-4">

              {[
                {
                  name: "Rahul Sharma",
                  disease: "Fever & Consultation",
                  time: "09:00 AM",
                },
                {
                  name: "Priya Das",
                  disease: "General Checkup",
                  time: "10:30 AM",
                },
                {
                  name: "Amit Roy",
                  disease: "Diabetes Follow-up",
                  time: "12:00 PM",
                },
              ].map((patient, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:bg-blue-50"
                >
                  <div>
                    <h3 className="text-lg font-bold">
                      {patient.name}
                    </h3>

                    <p className="text-slate-500">
                      {patient.disease}
                    </p>
                  </div>

                  <span className="rounded-full bg-blue-100 px-4 py-2 font-semibold text-blue-700">
                    {patient.time}
                  </span>
                </div>
              ))}

            </div>

          </div>

          {/* AI Assistant */}

          <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-blue-700 p-8 text-white shadow-xl">

            <h2 className="text-2xl font-bold">
              🤖 AI Assistant
            </h2>

            <p className="mt-4 text-blue-100">
              Ask AI to summarize reports, explain diseases,
              suggest precautions and assist with patient care.
            </p>

            <button className="mt-8 w-full rounded-xl bg-white py-3 font-bold text-indigo-700 transition hover:scale-105">
              Launch AI
            </button>

          </div>

        </div>

        {/* Recent Patients */}

        <div className="rounded-3xl bg-white p-8 shadow-xl">

          <div className="mb-6 flex items-center justify-between">

            <h2 className="text-2xl font-bold text-slate-800">
              👨‍⚕️ Recent Patients
            </h2>

            <button className="rounded-xl bg-green-600 px-5 py-2 text-white transition hover:bg-green-700">
              View All
            </button>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="py-4 text-left">
                    Patient
                  </th>

                  <th className="text-left">
                    Disease
                  </th>

                  <th className="text-left">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                <tr className="border-b">

                  <td className="py-5">
                    Rahul Sharma
                  </td>

                  <td>
                    Viral Fever
                  </td>

                  <td>
                    <span className="rounded-full bg-green-100 px-4 py-1 text-green-700">
                      Recovered
                    </span>
                  </td>

                </tr>

                <tr className="border-b">

                  <td className="py-5">
                    Priya Das
                  </td>

                  <td>
                    Diabetes
                  </td>

                  <td>
                    <span className="rounded-full bg-yellow-100 px-4 py-1 text-yellow-700">
                      Follow-up
                    </span>
                  </td>

                </tr>

                <tr>

                  <td className="py-5">
                    Amit Roy
                  </td>

                  <td>
                    Blood Pressure
                  </td>

                  <td>
                    <span className="rounded-full bg-blue-100 px-4 py-1 text-blue-700">
                      Stable
                    </span>
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </DoctorDashboardLayout>
  );
}