"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function DoctorLoginPage() {
    const router = useRouter();

const [formData, setFormData] = useState({
  email: "",
  password: "",
});
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!formData.email || !formData.password) {
    alert("Please fill all fields.");
    return;
  }

  try {
    const response = await fetch("/api/doctor/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (data.success) {
      alert("Doctor Login Successful!");

      localStorage.setItem("doctorToken", data.token);

      router.push("/doctor/dashboard");
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  }
};
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

        <div className="mb-8 text-center">

          <h1 className="text-3xl font-bold text-blue-600">
            Doctor Login
          </h1>

          <p className="mt-2 text-slate-500">
            Login to access your dashboard.
          </p>

        </div>

        <form
  onSubmit={handleSubmit}
  className="space-y-6"
>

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

          <Button
  type="submit"
  className="w-full"
  size="lg"
>
  Login
</Button>

        </form>

        <div className="mt-6 text-center">

          <Link
            href="/"
            className="text-blue-600 hover:underline"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}