import Container from "@/components/common/Container";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="bg-blue-600 py-24">
      <Container>

        <div className="text-center">

          <h2 className="text-4xl font-bold text-white">
            Ready to Experience Better Healthcare?
          </h2>

          <p className="mt-5 text-blue-100 text-lg">
            Book your appointment today and let our specialists take care of you.
          </p>

          <Button
            size="lg"
            className="mt-8 bg-white text-blue-600 hover:bg-slate-100"
          >
            Book Appointment
          </Button>

        </div>

      </Container>
    </section>
  );
}