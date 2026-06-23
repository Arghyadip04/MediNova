import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Experienced & Certified Doctors",
  "Digital Patient Records",
  "Online Appointment Booking",
  "24×7 Emergency Support",
  "Fast & Secure System",
  "Easy Report Management",
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-24">
      <Container>
        <SectionHeading
          badge="Why Choose Us"
          title="Healthcare Made Simple"
          description="Providing quality healthcare through technology and experienced professionals."
        />

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left */}
          <div className="flex justify-center">
            <Image
              src="/images/hero/doctor.png"
              alt="Doctor"
              width={500}
              height={600}
              className="rounded-3xl shadow-xl"
            />
          </div>

          {/* Right */}
          <div>
            <h3 className="text-3xl font-bold text-slate-900">
              Everything You Need In One Platform
            </h3>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              MediNova helps hospitals, clinics and patients
              manage appointments, records and healthcare
              operations efficiently.
            </p>

            <div className="mt-10 space-y-5">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-4">
                  <CheckCircle2 className="h-6 w-6 text-blue-600" />
                  <span className="text-lg text-slate-700">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}