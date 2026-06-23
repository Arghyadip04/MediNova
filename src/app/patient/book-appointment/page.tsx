"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function BookAppointmentPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    patientName: "",
    phone: "",
    doctor: "Dr. Sarah Johnson",
    department: "Cardiology",
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
  });

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (
      !formData.patientName ||
      !formData.phone ||
      !formData.appointmentDate ||
      !formData.appointmentTime ||
      !formData.reason
    ) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          patientId: "demo-user-id",
          ...formData,
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Appointment Booked Successfully!");

        setFormData({
          patientName: "",
          phone: "",
          doctor: "Dr. Sarah Johnson",
          department: "Cardiology",
          appointmentDate: "",
          appointmentTime: "",
          reason: "",
        });

        router.push("/patient/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Book Appointment
          </h1>

          <p className="mt-2 text-slate-500">
            Fill in the details below to schedule your appointment.
          </p>
        </div>

        <form
  onSubmit={handleSubmit}
  className="rounded-2xl bg-white p-8 shadow-sm"
>

          <div className="grid gap-6 md:grid-cols-2">

            {/* Patient Name */}

            <div>
              <label className="mb-2 block font-medium">
                Patient Name
              </label>

              <Input
  placeholder="Enter your name"
  value={formData.patientName}
  onChange={(e) =>
    setFormData({
      ...formData,
      patientName: e.target.value,
    })
  }
/>
            </div>

            {/* Phone */}

            <div>
              <label className="mb-2 block font-medium">
                Phone Number
              </label>

              <Input
  placeholder="+91 9876543210"
  value={formData.phone}
  onChange={(e) =>
    setFormData({
      ...formData,
      phone: e.target.value,
    })
  }
/>
            </div>

            {/* Doctor */}

            <div>
              <label className="mb-2 block font-medium">
                Select Doctor
              </label>

              <select
  className="w-full rounded-lg border p-3"
  value={formData.doctor}
  onChange={(e) =>
    setFormData({
      ...formData,
      doctor: e.target.value,
    })
  }
>
                <option>Dr. Sarah Johnson</option>
                <option>Dr. Michael Brown</option>
                <option>Dr. Emily Davis</option>
              </select>
            </div>

            {/* Department */}

            <div>
              <label className="mb-2 block font-medium">
                Department
              </label>

              <select
  className="w-full rounded-lg border p-3"
  value={formData.department}
  onChange={(e) =>
    setFormData({
      ...formData,
      department: e.target.value,
    })
  }
>
                <option>Cardiology</option>
                <option>Neurology</option>
                <option>Dermatology</option>
                <option>Orthopedics</option>
              </select>
            </div>

            {/* Date */}

            <div>
              <label className="mb-2 block font-medium">
                Appointment Date
              </label>

              <Input
  type="date"
  value={formData.appointmentDate}
  onChange={(e) =>
    setFormData({
      ...formData,
      appointmentDate: e.target.value,
    })
  }
/>
            </div>

            {/* Time */}

            <div>
              <label className="mb-2 block font-medium">
                Time Slot
              </label>

              <Input
  type="time"
  value={formData.appointmentTime}
  onChange={(e) =>
    setFormData({
      ...formData,
      appointmentTime: e.target.value,
    })
  }
/>
            </div>

          </div>

          {/* Reason */}

          <div className="mt-6">
            <label className="mb-2 block font-medium">
              Reason for Visit
            </label>

            <textarea
  rows={4}
  className="w-full rounded-lg border p-3"
  placeholder="Describe your health issue..."
  value={formData.reason}
  onChange={(e) =>
    setFormData({
      ...formData,
      reason: e.target.value,
    })
  }
/>
          </div>

          <Button
  type="submit"
  className="mt-8 w-full"
  size="lg"
  disabled={loading}
>
  {loading ? "Booking..." : "Book Appointment"}
</Button>

</form>

</div>

</DashboardLayout>
  );
}