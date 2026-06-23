import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, CalendarCheck } from "lucide-react";

import Container from "@/components/common/Container";
import FloatingCard from "@/components/common/FloatingCard";
import StatItem from "@/components/common/StatItem";

export default function Hero() {
  return (
    <section
  id="home"
  className="bg-gradient-to-b from-blue-50 via-white to-white pt-24"
>
      <Container>
        <div className="grid min-h-[88vh] items-center gap-12 py-16 lg:grid-cols-2">

          {/* Left */}
          <div>

            <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              Trusted Healthcare Platform
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight text-slate-900 lg:text-6xl">
              Better Healthcare
              <br />
              <span className="text-blue-600">
                For Every Patient.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              MediNova helps hospitals manage patients,
              appointments, doctors and medical records
              through one secure and modern healthcare platform.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Button size="lg">
                <CalendarCheck className="mr-2 h-5 w-5" />
                Book Appointment
              </Button>

              <Button variant="outline" size="lg">
                Learn More
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

            </div>

            <div className="mt-14 flex flex-wrap gap-10">

              <StatItem
                end={5000}
                suffix="+"
                label="Happy Patients"
              />

              <StatItem
                end={120}
                suffix="+"
                label="Doctors"
              />

              <StatItem
                end={15}
                suffix="+"
                label="Departments"
              />

            </div>

          </div>

          {/* Right */}

          <div className="flex justify-center">

            <div className="relative">

              <Image
                src="/images/hero/doctor.png"
                alt="Doctor"
                width={520}
                height={620}
                priority
                className="rounded-3xl"
              />

              <div className="absolute -left-10 top-10 hidden lg:block">
                <FloatingCard
                  title="Appointment"
                  subtitle="Today • 10:30 AM"
                />
              </div>

              <div className="absolute -right-10 bottom-10 hidden lg:block">
                <FloatingCard
                  title="Emergency"
                  subtitle="24×7 Available"
                />
              </div>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}