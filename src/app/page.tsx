import MainLayout from "@/components/layout/MainLayout";
import Hero from "@/components/landing/Hero";
import TrustSection from "@/components/landing/TrustSection";
import Services from "@/components/landing/Services";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import Doctors from "@/components/landing/Doctors";
import Departments from "@/components/landing/Departments";
import Testimonials from "@/components/landing/Testimonials";
import CTA from "@/components/landing/CTA";

export default function Home() {
  return (
    <MainLayout>
      <Hero />
      <TrustSection />
      <Services />
      <WhyChooseUs />
      <Doctors />
      <Departments />
      <Testimonials />
      <CTA />
    </MainLayout>
  );
}