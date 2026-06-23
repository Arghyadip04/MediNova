import Image from "next/image";
import { Button } from "@/components/ui/button";

interface DoctorCardProps {
  image: string;
  name: string;
  specialization: string;
  experience: string;
}

export default function DoctorCard({
  image,
  name,
  specialization,
  experience,
}: DoctorCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      <Image
        src={image}
        alt={name}
        width={400}
        height={400}
        className="h-72 w-full object-cover"
      />

      <div className="p-6">

        <h3 className="text-xl font-bold text-slate-900">
          {name}
        </h3>

        <p className="mt-2 text-blue-600">
          {specialization}
        </p>

        <p className="mt-2 text-slate-600">
          {experience}
        </p>

        <Button className="mt-6 w-full">
          Book Appointment
        </Button>

      </div>

    </div>
  );
}