"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";

interface Appointment {
  _id: string;
  doctor: string;
  department: string;
  appointmentDate: string;
  appointmentTime: string;
  status: string;
}

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await fetch("/api/appointments/user");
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

  const cancelAppointment = async (id: string) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    try {
      const response = await fetch("/api/appointments/cancel", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Appointment Cancelled Successfully!");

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
    <DashboardLayout>
      <div className="space-y-8">

        <div>
          <h1 className="text-3xl font-bold">
            My Appointments
          </h1>

          <p className="mt-2 text-slate-500">
            View all your booked appointments.
          </p>
        </div>

        {loading ? (
          <p className="text-lg">Loading...</p>
        ) : appointments.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 shadow">
            <h2 className="text-xl font-semibold">
              No Appointments Found
            </h2>

            <p className="mt-2 text-slate-500">
              Book your first appointment.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">

            {appointments.map((appointment) => (

              <div
                key={appointment._id}
                className="rounded-2xl border bg-white p-6 shadow-sm"
              >

                <div className="flex items-start justify-between">

                  <div>

                    <h2 className="text-2xl font-bold">
                      {appointment.doctor}
                    </h2>

                    <p className="mt-1 text-slate-500">
                      {appointment.department}
                    </p>

                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${
                      appointment.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : appointment.status === "Cancelled"
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {appointment.status}
                  </span>

                </div>

                <div className="mt-6 space-y-2">

                  <p>
                    📅{" "}
                    {new Date(
                      appointment.appointmentDate
                    ).toLocaleDateString()}
                  </p>

                  <p>
                    🕒 {appointment.appointmentTime}
                  </p>

                </div>


                  <Button
  onClick={() => cancelAppointment(appointment._id)}
  className="mt-6 bg-red-600 hover:bg-red-700"
>
  Cancel Appointment
</Button>


              </div>

            ))}

          </div>
        )}

      </div>
    </DashboardLayout>
  );
}