"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { toast } from "react-hot-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function EditDoctorPage() {
  const params = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    specialization: "",
    qualification: "",
    experience: "",
    hospital: "",
  });

  useEffect(() => {
  if (params?.id) {
    fetchDoctor();
  }
}, [params]);

  const fetchDoctor = async () => {
    try {
      const response = await fetch(`/api/admin/doctors/${params.id}`);
      const data = await response.json();

      if (data.success) {
        console.log(data);
        setFormData({
          fullName: data.doctor.fullName,
          email: data.doctor.email,
          phone: data.doctor.phone,
          specialization: data.doctor.specialization,
          qualification: data.doctor.qualification,
          experience: data.doctor.experience.toString(),
          hospital: data.doctor.hospital,
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const updateDoctor = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/admin/update-doctor", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: params.id,
          ...formData,
          experience: Number(formData.experience),
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Doctor Updated Successfully!");
        router.push("/admin/manage-doctors");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong.");
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <p>Loading...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-3xl font-bold">
          Edit Doctor
        </h1>

        <form
          onSubmit={updateDoctor}
          className="space-y-5 rounded-2xl bg-white p-8 shadow"
        >
          <Input
            placeholder="Full Name"
            value={formData.fullName}
            onChange={(e) =>
              setFormData({
                ...formData,
                fullName: e.target.value,
              })
            }
          />

          <Input
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
          />

          <Input
            placeholder="Phone"
            value={formData.phone}
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
          />

          <Input
            placeholder="Specialization"
            value={formData.specialization}
            onChange={(e) =>
              setFormData({
                ...formData,
                specialization: e.target.value,
              })
            }
          />

          <Input
            placeholder="Qualification"
            value={formData.qualification}
            onChange={(e) =>
              setFormData({
                ...formData,
                qualification: e.target.value,
              })
            }
          />

          <Input
            type="number"
            placeholder="Experience"
            value={formData.experience}
            onChange={(e) =>
              setFormData({
                ...formData,
                experience: e.target.value,
              })
            }
          />

          <Input
            placeholder="Hospital"
            value={formData.hospital}
            onChange={(e) =>
              setFormData({
                ...formData,
                hospital: e.target.value,
              })
            }
          />

          <Button
            type="submit"
            className="w-full"
          >
            Update Doctor
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
}