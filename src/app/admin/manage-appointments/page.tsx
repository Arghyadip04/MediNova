"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

interface Appointment {
  _id: string;
  patientName: string;
  doctor: string;
  department: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  status: string;
}

export default function ManageAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await fetch("/api/admin/appointments");
      const data = await response.json();

      if (data.success) {
        setAppointments(data.appointments);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const filteredAppointments = appointments.filter((appointment) => {
  const matchesSearch =
    appointment.patientName
      .toLowerCase()
      .includes(search.toLowerCase()) ||
    appointment.doctor
      .toLowerCase()
      .includes(search.toLowerCase()) ||
    appointment.department
      .toLowerCase()
      .includes(search.toLowerCase());

  const matchesStatus =
    statusFilter === "All" ||
    appointment.status === statusFilter;

  return matchesSearch && matchesStatus;
});
  return (
    <DashboardLayout>
      <div className="space-y-8">

          <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white shadow-2xl">

  <h1 className="text-4xl font-extrabold">
    📅 Manage Appointments
  </h1>

  <p className="mt-3 text-lg text-blue-100">
    Manage, search and monitor every appointment from one place.
  </p>

</div>
<div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-xl">

  <h2 className="mb-4 text-xl font-bold">
    🔍 Search & Filter
  </h2>

  <div className="mt-6 grid gap-4 md:grid-cols-2">

  <input
    type="text"
    placeholder="🔍 Search patient, doctor or department..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="rounded-xl border border-slate-300 bg-white px-4 py-3 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
  />

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="rounded-xl border border-slate-300 bg-white px-4 py-3 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
  >
    <option>All</option>
    <option>Pending</option>
    <option>Confirmed</option>
    <option>Rejected</option>
  </select>

</div>

  </div>

        {loading ? (
          <p>Loading...</p>
        ) : appointments.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 shadow">
            <h2 className="text-xl font-semibold">
              No Appointments Found
            </h2>
          </div>
        ) : (
          <div className="grid gap-6">

            {filteredAppointments.map((appointment) => (

              <div
                key={appointment._id}
                className="group overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-50 p-7 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(59,130,246,0.25)]"
              >

                <div className="mb-5 flex items-center justify-between">

  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-3xl text-white shadow-lg">
    📅
  </div>

  <span
    className={`rounded-full px-4 py-2 text-sm font-semibold ${
      appointment.status === "Confirmed"
        ? "bg-green-100 text-green-700"
        : appointment.status === "Pending"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-red-100 text-red-700"
    }`}
  >
    {appointment.status}
  </span>

</div>

<h2 className="text-3xl font-extrabold text-slate-800">
  {appointment.patientName}
</h2>

                <p className="mt-2">
                  👨‍⚕️ {appointment.doctor}
                </p>

                <p>
                  🩺 {appointment.department}
                </p>

                <p>
                  📅 {new Date(
                    appointment.appointmentDate
                  ).toLocaleDateString()}
                </p>

                <p>
                  🕒 {appointment.appointmentTime}
                </p>

                <p className="mt-3">
                  📝 {appointment.reason}
                </p>

              </div>

            ))}

          </div>
        )}

      </div>
    </DashboardLayout>
  );
}