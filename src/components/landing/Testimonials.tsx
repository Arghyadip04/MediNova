import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import TestimonialCard from "@/components/common/TestimonialCard";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Patient",
    review: "Excellent doctors and very smooth appointment booking experience.",
  },
  {
    name: "Priya Das",
    role: "Patient",
    review: "The system is simple, modern and helped me access my medical records easily.",
  },
  {
    name: "Ankit Roy",
    role: "Patient",
    review: "Professional healthcare service with great support staff.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-24">
      <Container>

        <SectionHeading
          badge="Testimonials"
          title="What Our Patients Say"
          description="Thousands of patients trust MediNova for their healthcare."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (
            <TestimonialCard
              key={item.name}
              {...item}
            />
          ))}
        </div>

      </Container>
    </section>
  );
}