import SectionHeading from "@/components/common/SectionHeading";
import ServiceCard from "@/components/common/ServiceCard";
import Container from "@/components/common/Container";

import {
  CalendarDays,
  ClipboardPlus,
  HeartPulse,
  Stethoscope,
  Ambulance,
  FileBarChart,
} from "lucide-react";

const services = [
  {
    icon: ClipboardPlus,
    title: "Patient Registration",
    description:
      "Register and manage patient information securely.",
  },
  {
    icon: CalendarDays,
    title: "Appointment Booking",
    description:
      "Book and manage appointments with doctors easily.",
  },
  {
    icon: Stethoscope,
    title: "Doctor Management",
    description:
      "Manage doctors, schedules and availability.",
  },
  {
    icon: HeartPulse,
    title: "Medical Records",
    description:
      "Maintain complete digital medical history.",
  },
  {
    icon: Ambulance,
    title: "Emergency Support",
    description:
      "Quick emergency patient handling and tracking.",
  },
  {
    icon: FileBarChart,
    title: "Reports & Analytics",
    description:
      "Generate useful hospital reports and insights.",
  },
];

export default function Services() {
  return (
    <section className="bg-slate-50 py-24">
      <Container>

        <SectionHeading
          badge="Our Services"
          title="Healthcare Services"
          description="Everything required to manage a modern healthcare system."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>

      </Container>
    </section>
  );
}