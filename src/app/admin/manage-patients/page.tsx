"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { toast } from "react-hot-toast";

interface Patient {
  _id: string;
  name: string;
  email: string;
  phone: string;
}

export default function ManagePatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
  fetchPatients();
}, []);

  const fetchPatients = async () => {
    try {
      const response = await fetch("/api/admin/patients");
      const data = await response.json();

      if (data.success) {
        setPatients(data.patients);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const deletePatient = async (id: string) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this patient?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(
      "/api/admin/delete-patient",
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      }
    );

    const data = await response.json();

    if (data.success) {
      toast.success("Patient Deleted Successfully!");

      fetchPatients();
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    console.error(error);
    toast.error("Something went wrong.");
  }
};
  const filteredPatients = patients.filter((patient) =>
  (patient.name ?? "").toLowerCase().includes(search.toLowerCase()) ||
  (patient.email ?? "").toLowerCase().includes(search.toLowerCase()) ||
  (patient.phone ?? "").includes(search)
);
  return (
    <DashboardLayout>
      <div className="space-y-8">

        <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white shadow-2xl">

  <h1 className="text-4xl font-extrabold">
    👥 Manage Patients
  </h1>

  <p className="mt-3 text-lg text-blue-100">
    View, search and manage all registered patients from one place.
  </p>

          
        </div>
        <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-xl">

  <h2 className="mb-4 text-xl font-bold">
    🔍 Search Patients
  </h2>

  <input
    type="text"
    placeholder="Search by name, email or phone..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full rounded-2xl border-2 border-blue-100 px-5 py-4 text-lg shadow-lg outline-none transition-all duration-300 focus:border-blue-500"
  />

</div>

<div className="mt-8 grid gap-5 md:grid-cols-3">

  <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow-xl">
    <p className="text-sm opacity-80">Total Patients</p>

    <h2 className="mt-3 text-4xl font-extrabold">
      {patients.length}
    </h2>
  </div>

  <div className="rounded-3xl bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white shadow-xl">
    <p className="text-sm opacity-80">Search Results</p>

    <h2 className="mt-3 text-4xl font-extrabold">
      {filteredPatients.length}
    </h2>
  </div>

  <div className="rounded-3xl bg-gradient-to-r from-purple-500 to-pink-600 p-6 text-white shadow-xl">
    <p className="text-sm opacity-80">Active Patients</p>

    <h2 className="mt-3 text-4xl font-extrabold">
      {patients.length}
    </h2>
  </div>

</div>

        {loading ? (
          <p>Loading...</p>
        ) : patients.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 shadow">
            <h2 className="text-xl font-semibold">
              No Patients Found
            </h2>
          </div>
        ) : (
          <div className="grid gap-6">

            {filteredPatients.map((patient) => (

              <div
                key={patient._id}
                className="group overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-50 p-7 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(59,130,246,0.25)]"
              >

                <div className="mb-5 flex items-center justify-between">

  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-3xl text-white shadow-lg">
    👤
  </div>

  <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
    🟢 Active
  </span>

</div>

<h2 className="text-3xl font-extrabold text-slate-800">
  {patient.name}
</h2>

                <div className="mt-5 space-y-3 text-slate-600">

  <p>
    📧 <span className="font-medium">{patient.email}</span>
  </p>

  <p>
    📱 <span className="font-medium">{patient.phone}</span>
  </p>

</div>
                <div className="mt-5">
  <button
  onClick={() => deletePatient(patient._id)}
  className="mt-6 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 px-5 py-3 font-semibold text-white transition-all duration-300 hover:scale-105"
>
  🗑 Delete Patient
</button>
</div>

              </div>

            ))}

          </div>
        )}

      </div>
    </DashboardLayout>
  );
}