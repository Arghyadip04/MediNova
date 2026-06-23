"use client";

import { useEffect, useState } from "react";
import DoctorDashboardLayout from "@/components/dashboard/DoctorDashboardLayout";
import { toast } from "react-hot-toast";

export default function DoctorAppointmentsPage() {
    const [appointments, setAppointments] = useState<any[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetchAppointments();
}, []);

const fetchAppointments = async () => {
  try {
    const response = await fetch("/api/doctor/appointments");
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
const confirmAppointment = async (id: string) => {
  try {
    const response = await fetch(
      "/api/doctor/confirm-appointment",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      }
    );

    const data = await response.json();

    if (data.success) {
      toast.success("Appointment Confirmed Successfully!");

      fetchAppointments();
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    console.error(error);
    toast.error("Something went wrong.");
  }
};
const rejectAppointment = async (id: string) => {
  try {
    const response = await fetch(
      "/api/doctor/reject-appointment",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      }
    );

    const data = await response.json();

    if (data.success) {
      toast.success("Appointment Rejected Successfully!");
      fetchAppointments();
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    console.error(error);
    toast.error("Something went wrong.");
  }
};

  return (
    <DoctorDashboardLayout>
      <div className="space-y-8">

        <div className="rounded-3xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 p-8 text-white shadow-2xl">

  <h1 className="text-4xl font-extrabold">
    📅 Today's Appointments
  </h1>

  <p className="mt-3 text-lg text-cyan-100">
    View, confirm and manage all your patient appointments from one place.
  </p>

</div>

<div className="grid gap-6 md:grid-cols-3">

  <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-cyan-100 p-6 shadow-xl">

    <h2 className="text-5xl font-black text-blue-700">
      {appointments.length}
    </h2>

    <p className="mt-2 text-slate-600">
      Total Appointments
    </p>

  </div>

  <div className="rounded-3xl bg-gradient-to-br from-green-50 to-green-100 p-6 shadow-xl">

    <h2 className="text-5xl font-black text-green-700">
      {
        appointments.filter(
          (a) => a.status === "Confirmed"
        ).length
      }
    </h2>

    <p className="mt-2 text-slate-600">
      Confirmed
    </p>

  </div>

  <div className="rounded-3xl bg-gradient-to-br from-yellow-50 to-orange-100 p-6 shadow-xl">

    <h2 className="text-5xl font-black text-orange-700">
      {
        appointments.filter(
          (a) => a.status === "Pending"
        ).length
      }
    </h2>

    <p className="mt-2 text-slate-600">
      Pending
    </p>

  </div>

</div>

        {loading ? (
  <p className="text-lg">Loading...</p>
) : appointments.length === 0 ? (
  <div className="rounded-2xl bg-white p-8 shadow-sm">
    <h2 className="text-xl font-semibold">
      No Appointments Found
    </h2>

    <p className="mt-2 text-slate-500">
      No patients have booked appointments yet.
    </p>
  </div>
) : (
  <div className="grid gap-6">

    {appointments.map((appointment) => (

      <div
        key={appointment._id}
        className="group overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-cyan-50 to-blue-50 p-7 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(59,130,246,0.25)]"
      >

        <h2 className="text-3xl font-extrabold text-slate-800">
          {appointment.patientName}
        </h2>

        <p className="mt-2 text-slate-500">
          {appointment.phone}
        </p>

        <p className="mt-4">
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

        <span
          className={`mt-5 inline-block rounded-full px-4 py-2 font-semibold ${
  appointment.status === "Confirmed"
    ? "bg-green-100 text-green-700"
    : appointment.status === "Pending"
    ? "bg-yellow-100 text-yellow-700"
    : "bg-red-100 text-red-700"
}`}
        >
          {appointment.status}
        </span>
        {appointment.status === "Pending" && (
  <div className="mt-5 flex gap-3">

    <button
      onClick={() => confirmAppointment(appointment._id)}
      className="rounded-lg bg-green-600 px-5 py-2 text-white transition hover:bg-green-700"
    >
      ✅ Confirm
    </button>

    <button
      onClick={() => rejectAppointment(appointment._id)}
      className="rounded-lg bg-red-600 px-5 py-2 text-white transition hover:bg-red-700"
    >
      ❌ Reject
    </button>

  </div>
)}

      </div>

    ))}

  </div>
)}

      </div>
    </DoctorDashboardLayout>
  );
}