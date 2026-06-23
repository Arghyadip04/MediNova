import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import DoctorCard from "@/components/common/DoctorCard";

const doctors = [
  {
    image: "/images/doctors/doctor1.jpg",
    name: "Dr. Sarah Johnson",
    specialization: "Cardiologist",
    experience: "12 Years Experience",
  },
  {
    image: "/images/doctors/doctor2.jpg",
    name: "Dr. David Wilson",
    specialization: "Neurologist",
    experience: "10 Years Experience",
  },
  {
    image: "/images/doctors/doctor3.jpg",
    name: "Dr. Emily Brown",
    specialization: "Orthopedic Surgeon",
    experience: "15 Years Experience",
  },
];

export default function Doctors() {
  return (
    <section className="bg-slate-50 py-24">
      <Container>

        <SectionHeading
          badge="Our Doctors"
          title="Meet Our Specialists"
          description="Experienced healthcare professionals dedicated to your well-being."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor.name}
              {...doctor}
            />
          ))}

        </div>

      </Container>
    </section>
  );
}