"use client";

import { useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { toast } from "react-hot-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AddDoctorPage() {
    const [formData, setFormData] = useState({
  fullName: "",
  email: "",
  phone: "",
  specialization: "Cardiology",
  qualification: "",
  experience: "",
  hospital: "",
  password: "",
});
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
if (
  !formData.fullName ||
  !formData.email ||
  !formData.phone ||
  !formData.specialization ||
  !formData.qualification ||
  !formData.experience ||
  !formData.hospital ||
  !formData.password
) {
  alert("Please fill all fields.");
  return;
}
  try {
    const response = await fetch("/api/admin/add-doctor", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        experience: Number(formData.experience),
      }),
    });

    const data = await response.json();

    if (data.success) {
      toast.success("Doctor Added Successfully!");

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        specialization: "Cardiology",
        qualification: "",
        experience: "",
        hospital: "",
        password: "",
      });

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
      <div className="mx-auto max-w-4xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Add Doctor
          </h1>

          <p className="mt-2 text-slate-500">
            Fill in the details below to add a new doctor.
          </p>
        </div>

        <form
  onSubmit={handleSubmit}
  className="rounded-2xl bg-white p-8 shadow-sm"
>

          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-medium">
                Full Name
              </label>

              <Input
  placeholder="Dr. John Smith"
  value={formData.fullName}
  onChange={(e) =>
    setFormData({
      ...formData,
      fullName: e.target.value,
    })
  }
/>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Email
              </label>

              <Input
  type="email"
  placeholder="doctor@example.com"
  value={formData.email}
  onChange={(e) =>
    setFormData({
      ...formData,
      email: e.target.value,
    })
  }
/>
            </div>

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

            <div>
              <label className="mb-2 block font-medium">
                Specialization
              </label>

              <select
  className="w-full rounded-lg border p-3"
  value={formData.specialization}
  onChange={(e) =>
    setFormData({
      ...formData,
      specialization: e.target.value,
    })
  }
>
                <option>Cardiology</option>
                <option>Neurology</option>
                <option>Orthopedics</option>
                <option>Dermatology</option>
                <option>Pediatrics</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Qualification
              </label>

              <Input
  placeholder="MBBS, MD"
  value={formData.qualification}
  onChange={(e) =>
    setFormData({
      ...formData,
      qualification: e.target.value,
    })
  }
/>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Experience (Years)
              </label>

              <Input
  type="number"
  placeholder="10"
  value={formData.experience}
  onChange={(e) =>
    setFormData({
      ...formData,
      experience: e.target.value,
    })
  }
/>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Hospital
              </label>

              <Input
  placeholder="MediNova Hospital"
  value={formData.hospital}
  onChange={(e) =>
    setFormData({
      ...formData,
      hospital: e.target.value,
    })
  }
/>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Password
              </label>

              <Input
  type="password"
  placeholder="********"
  value={formData.password}
  onChange={(e) =>
    setFormData({
      ...formData,
      password: e.target.value,
    })
  }
/>
            </div>

          </div>

          <Button
  type="submit"
  className="mt-8 w-full"
  size="lg"
>
  Add Doctor
</Button>

        </form>

      </div>
    </DashboardLayout>
  );
}