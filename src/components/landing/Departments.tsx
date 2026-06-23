import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import DepartmentCard from "@/components/common/DepartmentCard";

import {
  HeartPulse,
  Brain,
  Baby,
  Bone,
  Eye,
  Stethoscope,
} from "lucide-react";

const departments = [
  {
    icon: HeartPulse,
    title: "Cardiology",
    description: "Comprehensive heart care and treatment.",
  },
  {
    icon: Brain,
    title: "Neurology",
    description: "Advanced neurological diagnosis and care.",
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description: "Complete healthcare for children.",
  },
  {
    icon: Bone,
    title: "Orthopedics",
    description: "Bone, joint and muscle treatment.",
  },
  {
    icon: Eye,
    title: "Ophthalmology",
    description: "Modern eye care and surgery.",
  },
  {
    icon: Stethoscope,
    title: "General Medicine",
    description: "Daily health consultation and diagnosis.",
  },
];

export default function Departments() {
  return (
    <section className="py-24 bg-white">
      <Container>

        <SectionHeading
          badge="Departments"
          title="Our Medical Departments"
          description="Providing specialized healthcare across multiple medical disciplines."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {departments.map((department) => (
            <DepartmentCard
              key={department.title}
              {...department}
            />
          ))}

        </div>

      </Container>
    </section>
  );
}