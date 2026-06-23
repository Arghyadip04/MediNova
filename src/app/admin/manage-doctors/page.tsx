"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { toast } from "react-hot-toast";

interface Doctor {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  specialization: string;
  qualification: string;
  experience: number;
  hospital: string;
}

export default function ManageDoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await fetch("/api/admin/doctors");
      const data = await response.json();

      if (data.success) {
        setDoctors(data.doctors);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const deleteDoctor = async (id: string) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this doctor?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(
      "/api/admin/delete-doctor",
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
      toast.success("Doctor Deleted Successfully!");

      fetchDoctors();
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    console.error(error);
    toast.error("Something went wrong.");
  }
};
  const filteredDoctors = doctors.filter((doctor) =>
  doctor.fullName.toLowerCase().includes(search.toLowerCase()) ||
  doctor.email.toLowerCase().includes(search.toLowerCase()) ||
  doctor.specialization.toLowerCase().includes(search.toLowerCase())
);
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white shadow-2xl">

  <h1 className="text-4xl font-extrabold">
    👨‍⚕️ Manage Doctors
  </h1>

  <p className="mt-3 text-lg text-blue-100">
    Manage, edit and organize all registered doctors from one place.
  </p>

</div>

        
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">

  <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow-xl">
    <p className="text-sm opacity-80">
      Total Doctors
    </p>

    <h2 className="mt-3 text-4xl font-extrabold">
      {doctors.length}
    </h2>
  </div>

  <div className="rounded-3xl bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white shadow-xl">
    <p className="text-sm opacity-80">
      Specialists
    </p>

    <h2 className="mt-3 text-4xl font-extrabold">
      {new Set(doctors.map(d => d.specialization)).size}
    </h2>
  </div>

  <div className="rounded-3xl bg-gradient-to-r from-yellow-500 to-orange-500 p-6 text-white shadow-xl">
    <p className="text-sm opacity-80">
      Avg Experience
    </p>

    <h2 className="mt-3 text-4xl font-extrabold">
      {doctors.length
        ? Math.round(
            doctors.reduce(
              (sum, d) => sum + d.experience,
              0
            ) / doctors.length
          )
        : 0}+
    </h2>
  </div>

  <div className="rounded-3xl bg-gradient-to-r from-pink-500 to-rose-600 p-6 text-white shadow-xl">
    <p className="text-sm opacity-80">
      Hospitals
    </p>

    <h2 className="mt-3 text-4xl font-extrabold">
      {new Set(doctors.map(d => d.hospital)).size}
    </h2>
  </div>

</div>
          <div className="mt-8 rounded-3xl border border-blue-100 bg-white p-6 shadow-xl">

  <div className="mb-3 flex items-center gap-2">

    <span className="text-2xl">🔍</span>

    <h2 className="text-xl font-bold text-slate-800">
      Search Doctors
    </h2>

  </div>
  <input
    type="text"
    placeholder="🔍 Search by name, email or specialization..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full rounded-2xl border-2 border-blue-100 bg-white px-5 py-4 text-lg shadow-lg outline-none transition-all duration-300 focus:border-blue-500 focus:shadow-xl"
  />
</div>
        </div>

        {loading ? (
          <p className="text-lg">Loading...</p>
        ) : doctors.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold">
              No Doctors Found
            </h2>

            <p className="mt-2 text-slate-500">
              Add your first doctor.
            </p>
          </div>
        ) : (
          
          <div className="grid gap-6">
<div className="flex items-center justify-between">

  <h2 className="text-2xl font-bold text-slate-800">
    Registered Doctors
  </h2>

  <div className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
    {filteredDoctors.length} Doctors Found
  </div>

</div>
            {filteredDoctors.map((doctor) => (

              <div
                key={doctor._id}
                className="group overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-50 p-7 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(59,130,246,0.25)]"
              >
              <div className="mb-5 flex items-center justify-between">

  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-3xl text-white shadow-lg">
    👨‍⚕️
  </div>

  <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
    🟢 Available
  </span>

</div>
                <h2 className="text-3xl font-extrabold text-slate-800">
                  {doctor.fullName}
                </h2>

                <div className="mt-5 space-y-3 text-slate-600">

  <p>📧 <span className="font-medium">{doctor.email}</span></p>

  <p>📱 <span className="font-medium">{doctor.phone}</span></p>

  <div className="mt-4 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
  🩺 {doctor.specialization}
</div>

  <p>🎓 <span className="font-medium">{doctor.qualification}</span></p>

  <p>🏥 <span className="font-medium">{doctor.hospital}</span></p>

  <p>
    ⭐
    <span className="rounded-full bg-yellow-100 px-3 py-1 font-semibold text-yellow-700">
      {doctor.experience} Years Experience
    </span>
  </p>

</div>

                <div className="mt-8 flex flex-wrap gap-3">

  <Link
  href={`/admin/edit-doctor/${doctor._id}`}
  className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 font-semibold text-white transition-all duration-300 hover:scale-105"
>
  ✏️ Edit
</Link>

<button
  onClick={() => deleteDoctor(doctor._id)}
  className="rounded-xl bg-gradient-to-r from-red-500 to-rose-600 px-5 py-3 font-semibold text-white transition-all duration-300 hover:scale-105"
>
  🗑 Delete
</button>

</div>

              </div>

            ))}

          </div>
        )}

    </DashboardLayout>
  );
}